import type { CollectionEntry } from 'astro:content'


interface Props{
  post: CollectionEntry<'blog'>
}
export const Card = (props: Props) => {
  const { post } = props;
  const { title, tags, pubDate } = post.data;
  return (
    <a className="card min-h-[150px] relative" href={`posts/${post.slug}`}>
      <h1 className="text-2xl font-bold">{ title }</h1>
      <p className="text-slate-200">{ tags && tags.join(', ') }</p>
      <span className="absolute bottom-1.5 right-3 text-sm text-gray-300">{ new Date(pubDate).toLocaleDateString() }</span>
    </a>
  )
}