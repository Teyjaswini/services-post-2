export interface IPost {
    id: string;
    title: string;
    content: string;
}

export interface IPostRes {
    msg: string;
    data: IPost;
}