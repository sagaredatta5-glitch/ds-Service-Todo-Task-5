import { Component, OnInit } from '@angular/core';
import { TodoService } from '../../service/todo.service';
import { Itodo } from '../../model/todo';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmationComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

todoarry:Array<Itodo> = []

  constructor(private _todoservice:TodoService, private _snackbar:SnackbarService, private _matdilog:MatDialog) { }

  ngOnInit(): void {
this._todoservice.fetchdata()
.subscribe({
  next:data=>{
    this.todoarry=data
  },
  error:err=>{
    console.log(err);
    
  }
})
  }

  onremove(todoid:string){

    let configmt = new MatDialogConfig()
    configmt.width='400px',
    configmt.data=`Ate You Sure Removed Data`,
    configmt.disableClose=true


let matdilog = this._matdilog.open(GetconfirmationComponent,configmt)
matdilog.afterClosed().subscribe(isconfirm=>{
  if(isconfirm){
 this._todoservice.onremovetodo(todoid)
    .subscribe({
      next:data=>{
        this._snackbar.opensnackbar(data.msg)
      },
      error:err=>{
        this._snackbar.opensnackbar(err)
      }
    })
  }
})



   
  }

  onedit(todoid:Itodo){
this._todoservice.onedittodo(todoid)
  }

}
