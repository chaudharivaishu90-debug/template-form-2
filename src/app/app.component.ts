import { Component,ViewChild} from '@angular/core';
import { NgForm } from '@angular/forms';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'template-form-2';
@ViewChild('LoginForm')LoginForm!:NgForm;




  onLogin(){
    console.log(this.LoginForm)
      this.LoginForm.resetForm();


  }
}
