import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Post } from '../interface/post.model';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  private baseUrl = 'https://jsonplaceholder.typicode.com/posts';
  constructor(private http: HttpClient) {}

  ngOnInit() {}

  getAllPosts() {
    return this.http.get<Post[]>(this.baseUrl);
  }

  createPost(post: Post) {
    return this.http.post<Post>(this.baseUrl, post);
  }
}
