
import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IPost } from '../../models/post';
import { PostService } from '../../service/post.service';
import { SnackbarService } from '../../service/snackBar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  @ViewChild('PostForm') PostForm!: NgForm;

  editobj!: IPost;
  isInEditMode: boolean = false;

  constructor(
    private postservice: PostService,
    private snackbar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchpostvalue();
  }

  onpostsubmit() {

    if (this.PostForm.valid) {

      let postobj: IPost = {
        ...this.PostForm.value,
        id: Date.now().toString()
      };

      this.PostForm.reset();

      this.postservice.onpostadd(postobj)
        .subscribe({
          next: data => this.snackbar.openSnackBar(data.msg),
          error: err => this.snackbar.openSnackBar(err.msg)
        });
    }
  }

  fetchpostvalue() {

    this.postservice.Editpostsub$
      .subscribe({
        next: data => {

          if (data) {
            this.editobj = data;
            this.isInEditMode = true;

            this.PostForm.form.patchValue(data);
          }
        }
      });
  }

  onUpdate() {

    if (this.PostForm.valid) {

      let updatedobj: IPost = {
        ...this.PostForm.value,
        id: this.editobj.id
      };

      this.PostForm.reset();
      this.isInEditMode = false;

      this.postservice.onpostupdate(updatedobj)
        .subscribe({
          next: data => this.snackbar.openSnackBar(data.msg),
          error: err => this.snackbar.openSnackBar(err.msg)
        });
    }
  }

}