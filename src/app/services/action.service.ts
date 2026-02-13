import { Injectable, signal, WritableSignal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})

export class ActionServiceTs {


  private _likes: WritableSignal<number> = signal(0);
  private _dislikes: WritableSignal<number>  = signal(0);

  readonly likes = this._likes.asReadonly();
  readonly dislikes = this._dislikes.asReadonly();

  AñadeLike() {
    this._likes.update(valor => valor + 1);
    
  }

 QuitaLike() {
    this._likes.update(valor => valor -1);
    
  }

  AñadeDislike() {
    this._dislikes.update(valor => valor + 1);
  }
  
  QuitaDislike() {
    this._dislikes.update(valor => valor -1);
  }
}

