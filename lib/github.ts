export interface GitHubMeta {
  stars: number;
  language: string | null;
  updatedAt: string;
}

export interface GitHubRepo {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stars: number;
  language: string | null;
  updatedAt: string;
  fork: boolean;
  archived: boolean;
}

function githubHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github.v3+json",
  };
  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

export async function fetchRepoMeta(githubUrl: string): Promise<GitHubMeta | null> {
  const match = githubUrl.match(/github\.com\/([^/]+)\/([^/?#]+)/);
  if (!match) return null;

  const [, owner, repo] = match;

  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: githubHeaders(),
      next: { revalidate: 3600 },
    });

    if (!res.ok) return null;

    const data = await res.json();
    return {
      stars: data.stargazers_count ?? 0,
      language: data.language ?? null,
      updatedAt: data.pushed_at ?? data.updated_at,
    };
  } catch {
    return null;
  }
}

export async function fetchPublicRepos(username: string): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100&type=owner`,
      {
        headers: githubHeaders(),
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return [];

    const data = await res.json();

    return (data as Record<string, unknown>[])
      .filter((r) => !r.fork && !r.archived)
      .map((r) => ({
        name: r.name as string,
        description: (r.description as string | null) ?? null,
        html_url: r.html_url as string,
        homepage: (r.homepage as string | null) || null,
        stars: (r.stargazers_count as number) ?? 0,
        language: (r.language as string | null) ?? null,
        updatedAt: (r.pushed_at as string) ?? (r.updated_at as string),
        fork: r.fork as boolean,
        archived: r.archived as boolean,
      }));
  } catch {
    return [];
  }
}
