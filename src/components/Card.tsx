import type { CollectionEntry } from 'astro:content'


interface Props{
  post: CollectionEntry<'blog'>
}
export const Card = (props: Props) => {
  const { post } = props;
  const { title, tags, pubDate } = post.data;
  return (
    <article className="card min-h-[150px] relative">
      <a href={`posts/${post.slug}`} aria-label='Read more' className="flex flex-col gap-2 p-4 h-full">
        <h1 className="text-2xl font-bold">{ title }</h1>
        <p className="text-slate-200">{ tags && tags.join(', ') }</p>
        <span className="absolute bottom-1.5 right-3 text-sm text-gray-300">{ new Date(pubDate).toLocaleDateString() }</span>
      </a>
    </article>
  )
}