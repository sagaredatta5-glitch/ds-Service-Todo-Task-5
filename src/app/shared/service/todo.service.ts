import { Injectable } from '@angular/core';
import { Ires, Itodo } from '../model/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  private editobj$ : Subject<Itodo> = new Subject<Itodo>()

  editobservable = this.editobj$ as Observable<Itodo>

todoArry:Array<Itodo>=[
  {
    todoItem:'Mobile',
    todoId:'11'
  },
  {
    todoItem:'IPhone',
    todoId:'21'
  },
  {
    todoItem:'Vivo',
    todoId:'15'
  },
  {
    todoItem:'oppo',
    todoId:'33'
  }

]

constructor() { }

onedittodo(todo:Itodo){
  this.editobj$.next(todo)
}

fetchdata():Observable<Itodo[]>{
  return of (this.todoArry)
  
}


onaddtodo(todo:Itodo):Observable<Ires<Itodo>>{
  this.todoArry.push(todo)
  return of ({
    msg:`Todo Added Successfully!!!`,
    data:todo
  })
}


onremovetodo(todoi:string):Observable<Ires<Itodo>>{
  let getindex = this.todoArry.findIndex(t=>t.todoId===todoi)
  let reid = this.todoArry.splice(getindex,1)
  return of ({
    msg:`Todo removed successfully!!!!!`,
    data:reid[0]
  })
}

onupdatetodo(todo:Itodo):Observable<Ires<Itodo>>{
  let getindex = this.todoArry.findIndex(t=>t.todoId===todo.todoId)
  this.todoArry[getindex]=todo
  return of({
    msg:`todo updated successfully!!!`,
    data:todo
  })
}
  
}
