import TwitterWidgets from "@/components/embeds/TwitterWidgets";

interface TweetEmbedProps {
  url: string;
}

interface TweetOEmbed {
  html?: string;
}

/**
 * X's syndication endpoint (used by react-tweet) returns 403, so we use the
 * official oEmbed API for the initial server-rendered markup and let
 * widgets.js enhance it into the full embed in the browser.
 */
async function getTweetOEmbedHtml(url: string): Promise<string | null> {
  try {
    const endpoint = new URL("https://publish.twitter.com/oembed");
    endpoint.searchParams.set("url", url);
    endpoint.searchParams.set("omit_script", "true");
    endpoint.searchParams.set("dnt", "true");
    endpoint.searchParams.set("theme", "dark");

    const response = await fetch(endpoint, { next: { revalidate: 86400 } });
    if (!response.ok) return null;

    const data = (await response.json()) as TweetOEmbed;
    return data.html ?? null;
  } catch {
    return null;
  }
}

const TweetEmbed = async ({ url }: TweetEmbedProps) => {
  const html = await getTweetOEmbedHtml(url);

  return (
    <div className="tweet-embed mx-auto w-full max-w-xl">
      {html ? (
        <div dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <blockquote className="twitter-tweet" data-theme="dark" data-dnt="true">
          <a href={url} target="_blank" rel="noopener noreferrer">
            View this post on X
          </a>
        </blockquote>
      )}
      <TwitterWidgets />
    </div>
  );
};

export default TweetEmbed;
