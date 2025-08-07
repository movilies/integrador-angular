import { Injectable } from '@angular/core';
import { BroadcastService, MsalService } from '@azure/msal-angular';
import { Router } from '@angular/router';
import { Subscription, from, timer , throwError, of  } from 'rxjs';
import { switchMap, catchError } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { ConfiguraServicio } from '../modelo/configura-servicio';





@Injectable()
export class RestUserAuthService {


  private subscription: Subscription;
  private loggedIn: boolean;
  private grupoAcceso: string;
  baseUrlAcceso = environment.baseUrl + "admin-acceso";
  baseUrlConfig = environment.baseUrl + "ws_configuracion";



  //constructor(private router:Router) { }
  //this.router.navigate(['aplicacion']);

  constructor(
    private broadcastService: BroadcastService,
    private authService: MsalService,
    private router: Router,
    private http: HttpClient
  ) {
    if (this.authService.getUser()) {
      this.loggedIn = true;
    } else {
      this.loggedIn = false;
    }

  }


  public login(callback): void {
    this.authenticate(callback);
  }

  public authenticate(callback): void {

    this.authService.loginRedirect(environment.optiosMsal); /*then(
      data => {
        console.log("data", data);
        this.cargar(callback);
      },
      error => {
        console.log("error", error);
        callback(false);
      }
    );*/
  }

  public authenticateRedirect(callback): void {

    this.authService.loginPopup(environment.optiosMsal).then(
      data => {
        //console.log("data", data);
        this.cargar(callback);
      },
      error => {
        //console.log("error", error);
        callback(false);
      }

    );

  }



  cargar(callback) {

    this.broadcastService.subscribe("msal:loginFailure", (payload) => {
      //console.log("login failure " + JSON.stringify(payload));
      callback(false);
    });

    this.broadcastService.subscribe("msal:loginSuccess", (payload) => {
      //console.log("Token generado ok " + JSON.stringify(payload));
      this.saveAccessTokenToCache(payload._token);
      callback(true);
    });

    this.subscription=  this.broadcastService.subscribe("msal:acquireTokenFailure", (payload) => {
    
    });


  }

  logout(): void {
    
    this.broadcastService.getMSALSubject().next(1);
    if(this.subscription) {
      this.subscription.unsubscribe();
    }
    sessionStorage.removeItem("b2c.access.token");
    this.authService.logout();
  };

  isLoggedIn(): boolean {
    return this.authService.getUser() != null;
  };

  getUserEmail(): string {
    return this.getUser().idToken['emails'][0];
  }

  getUser() {
    return this.authService.getUser()
  }



  saveAccessTokenToCache(accessToken: string): void {
    sessionStorage.setItem("b2c.access.token", accessToken);
  };



  public obtenerInformacionGrupo() {
    let url = "https://graph.microsoft.com/v1.0/me/memberOf";
    return this.http.get(url, {
      headers: {
        "Authorization": "Bearer " + sessionStorage.getItem("msal.idtoken"),
        "Content-Type": "application/json"
      }
    })

  }


/*
public obtenerInformacionGrupo() {
  const url = "https://graph.microsoft.com/v1.0/me/memberOf";

  return from(this.authService.acquireTokenSilent(["Group.Read.All"])).pipe(
    switchMap((token: string) => {
      const headers = {
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      };
      return this.http.get("https://graph.microsoft.com/v1.0/me/memberOf", { headers });
    })
  );
}
*/








  public cargarInformacionAdministracion(userData: any, grupo): any {

    let dataPost: any = {};
    dataPost.id = userData.userIdentifier;
    dataPost.usuario = userData.idToken.preferred_username;
    dataPost.oid = userData.idToken.oid;
    dataPost.nombre = userData.idToken.name;
    dataPost.grupos = this.getListaGrupo(grupo.value);

    console.log("Datos a enviar::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::", );
    console.log("Datos a enviar:", dataPost);
    console.log("ID:", dataPost.id);
    console.log("Usuario:", dataPost.usuario);
    console.log("OID:", dataPost.oid);
    console.log("Nombre:", dataPost.nombre);
    console.log("Grupos:", dataPost.grupos);
    console.log("Datos a enviar:", JSON.stringify(dataPost, null, 2));

    return this.http.post(`${this.baseUrlAcceso}/acceso`, dataPost, {
      headers: {
        "Content-Type": "application/json"
      }
    })

  }



  getListaGrupo(lista: any[]) {
    let respuesta: any = [];
    if (lista) {
      lista.forEach(element => {
        respuesta.push(element.id);
      });
    }
    return respuesta;
  }



  public cargarConfiguracion(): any {
    return this.http.get(`${this.baseUrlConfig}/load-data`, {
      headers: {
        "Content-Type": "application/json"
      }
    })
  }


  public registrarConfiguracion(configuraServicio: ConfiguraServicio): any {
    return this.http.post(`${this.baseUrlConfig}/set-data`, configuraServicio, {
      headers: {
        "Content-Type": "application/json"
      }
    })
  }



  


























/*
  public crearGrupoAcceso(idUsuario): any {
    let group = {
      "description": "Integrador de Aplicaciones Rest",
      "displayName": environment.grupo,
      "groupTypes": ["Unified"],
      "mailEnabled": false,
      "mailNickname": environment.grupo,
      "securityEnabled": true,
      "owners@odata.bind": [`https://graph.microsoft.com/v1.0/users/${idUsuario}`],
      "members@odata.bind": [`https://graph.microsoft.com/v1.0/users/${idUsuario}`]
    };

    console.log("Creando grupo:", group);

    return this.http.post('https://graph.microsoft.com/v1.0/groups', group, {
      headers: {
        "Authorization": "Bearer " + sessionStorage.getItem("msal.idtoken"),
        "Content-Type": "application/json"
      }
    }).pipe(
      switchMap((data: any) => {
        console.log("Grupo creado:", data);
        
        // Esperar 3 segundos para evitar problemas de replicación en Azure AD
        return timer(3000).pipe(
          switchMap(() => this.verificarMiembroGrupo(data.id, idUsuario))
        );
      }),
      catchError(error => {
        console.error("Error creando grupo:", error);
        return throwError(error);
      })
    );
}

public verificarMiembroGrupo(groupId: string, userId: string) {
    const url = `https://graph.microsoft.com/v1.0/groups/${groupId}/members`;
    
    return from(this.authService.acquireTokenSilent(["Group.Read.All"])).pipe(
        switchMap((token: string) => {
            const headers = {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            };
            return this.http.get(url, { headers });
        }),
        switchMap((response: any) => {
            const miembros = response.value.map(m => m.id);
            if (!miembros.includes(userId)) {
                console.log("Usuario NO está en el grupo, agregándolo...");
                return this.agregarMiembroGrupo(groupId, userId);
            } else {
                console.log("Usuario ya es miembro del grupo.");
                return of(null);
            }
        })
    );
}

public agregarMiembroGrupo(groupId: string, userId: string) {
    const url = `https://graph.microsoft.com/v1.0/groups/${groupId}/members/$ref`;
    const body = { "@odata.id": `https://graph.microsoft.com/v1.0/users/${userId}` };

    return from(this.authService.acquireTokenSilent(["GroupMember.ReadWrite.All"])).pipe(
        switchMap((token: string) => {
            const headers = {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            };
            return this.http.post(url, body, { headers });
        })
    );
}
*/



  public crearGrupoAcceso(idUsuario): any {


    let group = {
      "description": "Integrador de Aplicaciones Rest",
      "displayName": environment.grupo,
      "groupTypes": [
        "Unified"
      ],
      "mailEnabled": false,
      "mailNickname": environment.grupo,
      "securityEnabled": true,
      "owners@odata.bind": [
        "https://graph.microsoft.com/v1.0/users/" + idUsuario,
      ],
      "members@odata.bind": [
        "https://graph.microsoft.com/v1.0/users/" + idUsuario,
      ]
    }

    console.log(":::::::::::::::::::::::::::::::::::::::::::::::--------------------::::::::::::::::::::::::::::::::::::::::");
    console.log(group);
    console.log(sessionStorage.getItem("msal.idtoken"));

    return this.http.post('https://graph.microsoft.com/v1.0/groups', group, {
      headers: {
        "Authorization": "Bearer " + sessionStorage.getItem("msal.idtoken"),
        "Content-Type": "application/json"
      }
    })

  }


/*
public crearGrupoAcceso(idUsuario: string) {
  const group = {
    "description": "Integrador de Aplicaciones Rest",
    "displayName": environment.grupo,
    "groupTypes": ["Unified"],
    "mailEnabled": false,
    "mailNickname": environment.grupo,
    "securityEnabled": true,
    "owners@odata.bind": [`https://graph.microsoft.com/v1.0/users/${idUsuario}`],
    "members@odata.bind": [`https://graph.microsoft.com/v1.0/users/${idUsuario}`]
  };

  console.log(":::::::::::::::::::::::::::::::::::::::::::::::--------------------::::::::::::::::::::::::::::::::::::::::");
  console.log(group);
  console.log(sessionStorage.getItem("msal.idtoken"));

  return from(this.authService.acquireTokenSilent({ scopes: ["Group.ReadWrite.All"] } as any)).pipe(
    switchMap((token: any) => {
      return this.http.post('https://graph.microsoft.com/v1.0/groups', group, {
        headers: {
          "Authorization": `Bearer ${token.accessToken}`,  // Asegúrate de usar `token.accessToken`
          "Content-Type": "application/json"
        }
      });
    })
  );
}
*/





















  public setGrupoAcceso(ga: string) {
    this.grupoAcceso = ga;
  }










}