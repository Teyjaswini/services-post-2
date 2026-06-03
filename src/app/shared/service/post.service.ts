import { Injectable } from "@angular/core";
import { IPost, IPostRes } from "../models/post";
import { Observable, of, Subject } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class PostService {

  Editpostsub$: Subject<IPost> = new Subject<IPost>();

  PostArr: Array<IPost> = [
    {
      id: '1',
      title: 'Angular Basics',
      content: 'Introduction to Angular Framework'
    },
    {
      id: '2',
      title: 'Angular Services',
      content: 'Understanding Dependency Injection'
    },
    {
      id: '3',
      title: 'Template Driven Forms',
      content: 'Working with ngModel and ngForm'
    },
    {
      id: '4',
      title: 'RxJS Observables',
      content: 'Using Observables and Subjects in Angular'
    }
  ];

  constructor() { }

  fetposts(): Observable<IPost[]> {
    return of(this.PostArr);
  }

  onpostadd(postobj: IPost): Observable<IPostRes> {

    this.PostArr.push(postobj);

    return of<IPostRes>({
      msg: `The New Post Is Added Successfully !!`,
      data: postobj
    });
  }

  onpostremove(id: string): Observable<IPostRes> {

    let getindex = this.PostArr.findIndex(post => post.id === id);

    let removedPost = this.PostArr.splice(getindex, 1);

    return of<IPostRes>({
      msg: `The Post With Id ${removedPost[0].id} Is Removed Successfully !!`,
      data: removedPost[0]
    });
  }

  onpostupdate(updatedobj: IPost): Observable<IPostRes> {

    let getindex = this.PostArr.findIndex(
      post => post.id === updatedobj.id
    );

    this.PostArr[getindex] = updatedobj;

    return of<IPostRes>({
      msg: `The Post With Id ${updatedobj.id} Is Updated Successfully !!`,
      data: updatedobj
    });
  }
}