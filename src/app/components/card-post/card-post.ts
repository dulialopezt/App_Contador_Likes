import { Component, input, Input, InputSignal } from '@angular/core';
import { Post } from '../../interfaces/post.interfaces';
import { ActionServiceTs } from '../../services/action.service';

@Component({
  selector: 'app-card-post',
  imports: [],
  templateUrl: './card-post.html',
  styleUrl: './card-post.css',
})
export class CardPost {
  //post? :InputSignal<Post> =input();
 @Input() post!:Post;

 constructor(
      private actionService: ActionServiceTs)
  {

  }

 like:boolean= false;
 dislike:boolean= false;


 tooglelike():void{
    //this.like=!this.like;
    //this.actionService.AñadeLike();

    /* if (!this.like) {
      this.actionService.AñadeLike();
    }
    this.like = true;
    this.dislike = false;*/

   // Si ya tenía like ,lo quita
  if (this.like) {
    this.like = false;
    this.actionService.QuitaLike();
    return;
  }

  
   //Si tenía like , lo cambia a dislike
  if (this.dislike) {
    this.dislike = false;
    this.actionService.QuitaDislike();
    return;
  }

  // Primer like
  this.like = true;
  this.actionService.AñadeLike();    
 }

 toogleDislike():void{
   // this.dislike=!this.dislike;
   // this.actionService.AñadeDislike();
   /* if (!this.dislike) {
      this.actionService.AñadeDislike();
    }
    this.dislike = true;
    this.like = false;*/
    // Si ya tenía dislike ,lo quita
  if (this.dislike) {
    this.dislike = false;
    this.actionService.QuitaDislike();
    return;
  }

   //Si tenía like , lo cambia a dislike
  if (this.like) {
    this.like = false;
    this.actionService.QuitaLike();
    return;
  }

  // Primer dislike
  this.dislike = true;
  this.actionService.AñadeDislike();

   
    
 }
}
