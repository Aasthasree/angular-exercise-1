import { Component, OnInit } from '@angular/core';
import { Apiservice } from '../../services/apiservice';
import { Post } from '../../interface/post.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-inline-component',
  imports: [FormsModule],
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
      console.log(this.posts);
    });
  }

  onEdit(record: any) {
    this.onDelete();
    record.isEditable = true;
  }

  onSave(item: Post) {
    if (!item.userId || !item.title || !item.body) {
      alert('Provide all values');
      return;
    }
    if (item.id === 0) {
      this.apiService.createPost(item).subscribe({
        next: (response) => {
          console.log('Post created:', response);
          Object.assign(item, response, { isEditable: false });
        },
        error: (err) => {
          console.error('Error creating post:', err);
        },
      });
    } else {
      console.log('Update logic goes here');
    }
  }

  addNew() {
    this.onDelete();
    const newObj = {
      userId: 0,
      id: 0,
      title: '',
      body: '',
      isEditable: true,
    };
    this.posts.unshift(newObj);
  }

  onDelete() {
    this.posts.forEach((data) => {
      data.isEditable = false;
    });
  }

  onCancel(item: any) {
    if (item.id === 0) {
      this.posts.splice(0, 1);
    }
    item.isEditable = false;
  }
}
