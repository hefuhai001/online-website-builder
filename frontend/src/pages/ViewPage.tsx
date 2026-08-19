import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { PUBLIC_BASE_URL } from "../services/api";

export function ViewPage() {
  const { slug } = useParams<{ slug: string }>();
  const [url, setUrl] = useState("");

  useEffect(() => {
    if (slug) {
      setUrl(`${PUBLIC_BASE_URL}/${slug}`);
    }
  }, [slug]);

  if (!slug) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-[var(--color-text-muted)]">无效的链接</div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white">
      {url && (
        <iframe
          title={`public-page-${slug}`}
          src={url}
          className="w-full h-full border-0"
        />
      )}
    </div>
  );
}
