interface BlogTagsProps {
  tags: string[];
}

export function BlogTags({ tags }: BlogTagsProps) {
  if (tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="text-xs tracking-wide text-gray-500 border border-gray-700 px-2 py-0.5"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
