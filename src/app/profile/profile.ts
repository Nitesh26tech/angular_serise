import { Component } from "@angular/core";

@Component({
        selector:'profile',
        // template:`<h1>Profile Custom Component</h1>`,
        // styles : `h1{color:green}`,
        templateUrl : './profile.html',
        styleUrl : './profile.css'
})

export class profile{
        //property
       handleClickEvent(){
        alert("function Called 1 ")
        this.otherFunction()
       }

       otherFunction(){
        console.log("other function Called 2")
       }
}