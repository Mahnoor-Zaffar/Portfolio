import type { Article } from "@/content/site";

const HASHNODE_API = "https://gql-beta.hashnode.com/";
const HASHNODE_USERNAME = "noorz";

type HashnodeResponse = {
  data?: {
    user?: {
      posts?: {
        edges?: Array<{
          node?: {
            title?: string;
            url?: string;
            publishedAt?: string;
            readTimeInMinutes?: number;
          };
        }>;
      };
    };
  };
  errors?: Array<{ message?: string }>;
};

const latestPostsQuery = `
  query LatestPosts($username: String!) {
    user(username: $username) {
      posts(first: 4) {
        edges {
          node {
            title
            url
            publishedAt
            readTimeInMinutes
          }
        }
      }
    }
  }
`;

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));

export async function fetchLatestHashnodePosts(signal?: AbortSignal): Promise<Article[]> {
  const response = await fetch(HASHNODE_API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: latestPostsQuery, variables: { username: HASHNODE_USERNAME } }),
    signal,
  });

  if (!response.ok) throw new Error("Hashnode request failed");

  const payload = (await response.json()) as HashnodeResponse;
  if (payload.errors?.length) throw new Error(payload.errors[0].message || "Hashnode returned an error");

  const articles = (payload.data?.user?.posts?.edges ?? []).flatMap(({ node }) => {
    if (!node?.title || !node.url || !node.publishedAt || !node.readTimeInMinutes) return [];
    return [{
      title: node.title,
      href: node.url,
      date: formatDate(node.publishedAt),
      publishedAt: node.publishedAt,
      readTime: `${node.readTimeInMinutes} min`,
    }];
  });

  if (!articles.length) throw new Error("Hashnode returned no posts");
  return articles;
}
