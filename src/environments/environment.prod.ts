// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `.angular-cli.json`.

/*
export const environment = {
  production: true,
  grupo:'integrador-cordoba-produccion',
  baseUrl: 'https://development.ciadti.co:8090/integrador-rest/servicios/'  ,
  configuracionMsal :{
    clientID: '38ce0e42-d6d2-4d36-84f4-7291f1b69b9b',
    authority: "https://login.microsoftonline.com/adc9c621-a36c-42e1-9f4a-edc610b1dfd1/",
    validateAuthority: true,
    redirectUri: "https://development.ciadti.co:8090/integrador-seven/load",
    cacheLocation: "sessionStorage",
    postLogoutRedirectUri: "https://development.ciadti.co:8090/integrador-seven/",
    navigateToLoginRequestUrl: false,
    popUp: false,
    consentScopes: [
    ],
    correlationId: '1234',
    piiLoggingEnabled: true,
    unprotectedResources: ["https://development.ciadti.co:8090/integrador-rest/servicios/"]
  },
  optiosMsal:[
  ]
};
*/


export const environment = {
  production: true,
  grupo:'integradorws-produccion-cordoba',
  baseUrl: 'https://academico.unicordoba.edu.co/integrador-rest/servicios/',
  configuracionMsal :{
    clientID: '2aaa1718-fa97-4ceb-b1eb-bdd210826b76',
    authority: "https://login.microsoftonline.com/70986ee4-5379-4586-bd23-5a90b4ec2c0e",
    validateAuthority: true,
    redirectUri: "https://academico.unicordoba.edu.co/integrador-web/load",
    cacheLocation: "sessionStorage",
    postLogoutRedirectUri: "https://academico.unicordoba.edu.co/integrador-web/",
    navigateToLoginRequestUrl: false,
    popUp: false,
    consentScopes: [
    ],
    correlationId: '12345',
    piiLoggingEnabled: true,
    unprotectedResources: ["https://academico.unicordoba.edu.co/integrador-rest/servicios/"]
  },
  optiosMsal:[
  ]
};



/*
export const environment = {
  production: true,
  grupo:'integrador-cordoba-pruebas',
  baseUrl: 'http://localhost:8084/integrador-rest/servicios/'  ,
  configuracionMsal :{
    clientID: '38ce0e42-d6d2-4d36-84f4-7291f1b69b9b',
    authority: "https://login.microsoftonline.com/adc9c621-a36c-42e1-9f4a-edc610b1dfd1/",
    validateAuthority: true,
    redirectUri: "http://localhost:8084/integrador-seven/load",
    cacheLocation: "sessionStorage",
    postLogoutRedirectUri: "http://localhost:8084/integrador-seven/",
    navigateToLoginRequestUrl: false,
    popUp: false,
    consentScopes: [
    ],
    correlationId: '1234',
    piiLoggingEnabled: true,
    unprotectedResources: ["http://172.26.6.4:8084/integrador-rest/servicios/"]
  },
  optiosMsal:[
  ]
};
*/