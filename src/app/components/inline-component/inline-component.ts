import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../services/apiservice';
import { Post } from '../../interface/post.model';

@Component({
  selector: 'app-inline-component',
  imports: [],
  templateUrl: './inline-component.html',
  styleUrl: './inline-component.scss',
})
export class InlineComponent implements OnInit {
  posts: Post[] = [];

  constructor(private apiService: Apiservice) {}

  ngOnInit() {
    this.getPosts();
  }

  getPosts() {
    this.apiService.getAllPosts().subscribe((data: Post[]) => {
      this.posts = data;
    });
  }
}
