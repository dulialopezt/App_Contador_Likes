import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/post.service';
import { Post } from '../../interfaces/post.interfaces';
import { CardPost } from "../../components/card-post/card-post";
import { ActionServiceTs } from '../../services/action.service';

@Component({
  selector: 'app-home',
  imports: [
    CardPost]
    ,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home  implements OnInit{

  posts: Post []=[];
  isLoading = true;

  constructor (
     private postService :PostService ,
     public actionService: ActionServiceTs)
  {
        console.log('constructor');
  }

  ngOnInit(): void {
      console.log('ngOnInit ...l')
      this.getPosts();
  
      setTimeout(() => {
        console.log('settimeout');
          this.isLoading=false;
      },3000)
   }

  getPosts(){
      this.posts = this.postService.posts;
      
      console.log(this.posts);
  }

}
