import type { CollectionEntry } from "astro:content";
import { useCallback, useEffect, useState } from "react";
import { Card } from "./Card";


interface Props{
  posts: Array<CollectionEntry<'blog'>>
}

export const FilterPost = (props : Props) => {

  const { posts } = props;
  const [tags, setTags] = useState<Array<string>>([]);
  const [filteredTags, setFilteredTags] = useState<Array<string>>([]);

  const getTags = useCallback((posts: Array<CollectionEntry<'blog'>>) => {
    const allTags = posts.flatMap((p) => p.data.tags ?? []);
    setTags([...new Set(allTags)]);
  }, []);

  useEffect(() => {
    getTags(posts);
  }, []);

  const isFilteredClass = useCallback((tag:string) => {
    const isFilter =  filteredTags.includes(tag);
    if(isFilter) return `bg-yellow-900 text-yellow-300`;
    return `bg-slate-900 text-gray-300`
  }, [filteredTags]);

  const handleFilteredTags = (tag:string) => {
    const isFilter = filteredTags.includes(tag);
    if(isFilter){
      setFilteredTags(filteredTags.filter((t) => t !== tag));
    }else{
      setFilteredTags([...filteredTags, tag]);
    }
  }

  const filteredPost = posts.filter((post) => {
    if(filteredTags.length === 0) return true;
    return filteredTags.some((tag) => post.data.tags?.includes(tag));
  })
  

  return (
    <>
      <section className="flex flex-row mt-5">
        {
          tags.map((tag, index) => (
            <button key={`${tag}-${index}`} onClick={() => handleFilteredTags(tag)} className={`text-xs font-medium me-2 px-2.5 py-0.5 rounded-full hover:cursor-pointer ${isFilteredClass(tag)}`}>{tag}</button>
          ))
        }

      </section>
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
        {
          filteredPost.map((post) => (
            <Card post={post} key={post.id} />
          ))
        }
      </section>
      <section className="flex flex-row justify-between items-center mt-4 text-gray-300">
        <span>{filteredTags.length > 0 ? `Filtered by: ${filteredTags.join(', ')}` : 'No filters applied'}</span>
        <span>Results: {filteredPost.length}</span>
      </section>
    </>
  )
}
