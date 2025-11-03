export interface Post{
 id: number,
 title: string,
 content: string,
}

export const posts: Post[] = [
    {id:1, title:"post 1", content:"content 1"},
    {id:2, title:"post 2", content:"content 2"},
    {id:3, title:"post 3", content:"content 3"}
]