import { Component, OnInit, ViewChild } from '@angular/core';
import { TodoService } from '../../service/todo.service';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../model/todo';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
isineditmode:boolean=false
@ViewChild('todoform') todoform!:NgForm

geteditid!:Itodo

  constructor(private _todoservice:TodoService, private _snackbar:SnackbarService) { }

  ngOnInit(): void {
  this._todoservice.editobservable
  .subscribe({
    next:data=>{
      this.todoform.form.patchValue(data)
      this.isineditmode=true
      this.geteditid=data

    }
  })
  }

  onsubmit(){
if(this.todoform.valid){
  let todoobj:Itodo={
    ...this.todoform.value,
    todoId:Date.now().toString()
  }
  this._todoservice.onaddtodo(todoobj)
  .subscribe({
    next:data=>{
      this._snackbar.opensnackbar(data.msg)
      this.todoform.reset()
    },
    error:err=>{
      console.log(err);
      
    }
  })
}
  }

  onupdate(){
    if(this.todoform.valid){
      let updatedobj:Itodo={
        ...this.todoform.value,
        todoId:this.geteditid.todoId
      }
this._todoservice.onupdatetodo(updatedobj)
.subscribe({
  next:data=>{
    this._snackbar.opensnackbar(data.msg)
    this.todoform.reset()
    this.isineditmode=false
  }
})

    }
  }

}
