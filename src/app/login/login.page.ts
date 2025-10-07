import { Component, OnInit } from '@angular/core';
import { LoginServices } from '../servicios/LoginServices';
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { addDoc, collection, getFirestore, getDoc, where, query, getDocs } from "firebase/firestore";


const provider = new GoogleAuthProvider();
@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage implements OnInit {


  public nombre: string = '';
  public password: string = '';
  public categoria: string = '';
  public uid: string = '';
  public email: string = '';

  private app;
  private auth;
  private fire;

  constructor(public loginServ: LoginServices) {

    this.app = initializeApp(firebaseConfig);
    this.auth = getAuth(this.app);
    this.fire = getFirestore(this.app);
  }
  ngOnInit(): void {
  }



  loguear() {
    console.log(this.nombre + this.password);
    this.loginServ.enviarLogin(this.nombre, this.password).subscribe(
      {
        next(value) {
          console.log(value);
        }, error(err) {
          console.info(err);
        },
      }
    )
  }

  registrar() {
    localStorage.setItem('usuario', '');
    signInWithPopup(this.auth, provider)
      .then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential?.accessToken;
        console.log(token);
        // The signed-in user info.
        const user = result.user;
        console.info(user);
        this.uid = user.uid;
        this.nombre = user.displayName ?? '';
        this.email = user.email ?? '';

        let data = addDoc(collection(this.fire, "USer"), {
          Id: this.uid, nombre: this.nombre, email: this.email, categoria: this.categoria
        });

      }).catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        const credential = GoogleAuthProvider.credentialFromError(error);
        // ...
      });

  }

  entrar() {

    localStorage.setItem('usuario', '');
    signInWithPopup(this.auth, provider)
      .then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential?.accessToken;
        console.log(token);
        // The signed-in user info.
        const user = result.user;

        let qu = query(collection(this.fire, "USer"), where("Id", "==", user.uid));
        getDocs(qu).then((data) => {

          if (data.docs.length > 0) {

            this.nombre = data.docs[0].data()["nombre"];
            this.categoria = data.docs[0].data()["categoria"];
          } else {
            this.nombre = "no encontrado";

          }
        });

      }).catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        const credential = GoogleAuthProvider.credentialFromError(error);
        // ...
      });
  }

}



const firebaseConfig = {
  apiKey: "AIzaSyDK_n7c75wZANDreY2gW4sRiQj8xSZlnz4",
  authDomain: "comercio-2ca41.firebaseapp.com",
  projectId: "comercio-2ca41",
  storageBucket: "comercio-2ca41.firebasestorage.app",
  messagingSenderId: "104066751373",
  appId: "1:104066751373:web:d00b397d9159a42a8cbbc4",
  measurementId: "G-K04JNBH0KC"
};