import { Component, OnInit } from '@angular/core';
import { IPost } from '../../models/post';
import { PostService } from '../../service/post.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { SnackbarService } from '../../service/snackBar.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

  PostArr: IPost[] = [];

  constructor(
    private postservice: PostService,
    private matdialog: MatDialog,
    private snackbar: SnackbarService
  ) { }

  ngOnInit(): void {

    this.postservice.fetposts()
      .subscribe({
        next: data => {
          this.PostArr = data;
        }
      });
  }

  onRemove(id: string) {

    let config = new MatDialogConfig();

    config.width = '300px';
    config.disableClose = true;
    config.data = `Are You Sure ? You Want To Remove This Id ${id}`;

    let matref = this.matdialog.open(
      GetConfirmComponent,
      config
    );

    matref.afterClosed()
      .subscribe(res => {

        if (res) {

          this.postservice.onpostremove(id)
            .subscribe({
              next: data => this.snackbar.openSnackBar(data.msg),
              error: err => this.snackbar.openSnackBar(err.msg)
            });
        }
      });
  }

  onEdit(post: IPost) {
    this.postservice.Editpostsub$.next(post);
  }

  trackByfun(index: number, post: IPost) {
    return post.id;
  }

}