# TheBarApp — Frontend

Aplicació web per gestionar la carta de begudes d'un bar. Feta amb **Quasar Framework** (basat en Vue 3).

---

## Índex

1. [Descripció del projecte](#1-descripció-del-projecte)
2. [Requisits previs](#2-requisits-previs)
3. [Instal·lació i posada en marxa](#3-installació-i-posada-en-marxa)
4. [Estructura de carpetes](#4-estructura-de-carpetes)
5. [Les pàgines de l'aplicació](#5-les-pàgines-de-laplicació)
6. [El sistema de rutes i protecció de pàgines](#6-el-sistema-de-rutes-i-protecció-de-pàgines)
7. [Com es comunica amb el backend (Axios)](#7-com-es-comunica-amb-el-backend-axios)
8. [El sistema d'autenticació](#8-el-sistema-dautenticació)
9. [Els Composables (la lògica de l'app)](#9-els-composables-la-lògica-de-lapp)
10. [Ordres útils](#10-ordres-útils)
11. [Preguntes freqüents](#11-preguntes-freqüents)

---

## 1. Descripció del projecte

**TheBarApp** és una aplicació web que permet als usuaris d'un bar consultar la carta de begudes. Els administradors poden, a més, crear, editar i eliminar productes del catàleg.

### Rols d'usuari

| Rol                         | Permisos                                          |
| --------------------------- | ------------------------------------------------- |
| **Visitant (no registrat)** | Només pot veure el login i el registre            |
| **Usuari registrat**        | Pot veure la llista de begudes i els seus detalls |
| **Administrador**           | Pot crear, editar i eliminar begudes              |

> El frontend es connecta a un backend Nuxt 3 que ha d'estar funcionant al port **3000**.

---

## 2. Requisits previs

Abans de començar, assegura't de tenir instal·lat:

- **Node.js** v18 o superior → [nodejs.org](https://nodejs.org)
  - Per comprovar-ho: `node --version`
- **npm** (ve inclòs amb Node.js)
- El **backend** de TheBarApp funcionant a `http://localhost:3000`

> **Nota per a principiants:** Una "terminal" és la finestra negra on escrius ordres. A Windows s'obre fent `Win + R` i escrivint `powershell`.

---

## 3. Instal·lació i posada en marxa

### Pas 1: Instal·lar les dependències

Obre una terminal a la carpeta del projecte i executa:

```bash
npm install
```

Això descarrega totes les llibreries necessàries. Pot trigar uns minuts la primera vegada.

### Pas 2: Arrancar l'aplicació en mode de desenvolupament

```bash
npx quasar dev
```

Si tot ha anat bé, veuràs:

```
App running at: http://localhost:9000
```

Obre el navegador i vés a **http://localhost:9000**

> ⚠️ **Important:** El backend ha d'estar funcionant ABANS d'arrancar el frontend. Si no, les peticions fallaran.

### Pas 3: Construir per a producció (quan estiguis llest per desplegar)

```bash
npx quasar build
```

Genera els fitxers optimitzats a la carpeta `dist/`.

---

## 4. Estructura de carpetes

```
src/
├── assets/              # Imatges, fonts i recursos estàtics
├── boot/
│   ├── auth.js          # Guardià de navegació (protecció de rutes)
│   └── axios.js         # Configuració del client HTTP
├── components/
│   └── EssentialLink.vue # Components reutilitzables
├── composables/
│   ├── useAuth.js       # Lògica d'autenticació (login/logout)
│   ├── useDrinks.js     # Obtenir la llista de begudes
│   ├── useDrinkDetail.js # Obtenir el detall d'una beguda
│   ├── useDrinkCreate.js # Crear una beguda nova
│   ├── useLogin.js      # Lògica del formulari de login
│   └── useRegister.js   # Lògica del formulari de registre
├── css/
│   ├── app.scss         # Estils globals
│   └── quasar.variables.scss # Variables de colors i tema
├── layouts/
│   └── MainLayout.vue   # Estructura base (barra de navegació, etc.)
├── pages/
│   ├── IndexPage.vue    # Pàgina principal
│   ├── LoginPage.vue    # Formulari de login
│   ├── RegisterUser.vue # Formulari de registre
│   ├── DrinksPage.vue   # Llista de totes les begudes
│   ├── DrinkDetail.vue  # Detall d'una beguda
│   ├── DrinkCreate.vue  # Formulari per crear una beguda (admin)
│   ├── DrinkUpDel.vue   # Formulari per editar/eliminar (admin)
│   ├── HappyHour.vue    # Pàgina de Happy Hour
│   ├── AboutPage.vue    # Pàgina d'informació
│   └── ErrorNotFound.vue # Pàgina d'error 404
├── router/
│   ├── index.js         # Inicialització del router de Vue
│   └── routes.js        # Definició de totes les rutes
└── utils/
    └── validationSchemas.js # Esquemes de validació de formularis
```

---

## 5. Les pàgines de l'aplicació

### Resum de totes les pàgines

| URL               | Pàgina       | Descripció                      | Accés               |
| ----------------- | ------------ | ------------------------------- | ------------------- |
| `/`               | IndexPage    | Pàgina de benvinguda            | Usuaris autenticats |
| `/login`          | LoginPage    | Formulari d'inici de sessió     | Tothom              |
| `/register`       | RegisterUser | Formulari de registre           | Tothom              |
| `/drinks`         | DrinksPage   | Catàleg de totes les begudes    | Usuaris autenticats |
| `/drink/:id`      | DrinkDetail  | Detall d'una beguda concreta    | Usuaris autenticats |
| `/drink/create`   | DrinkCreate  | Formulari per crear beguda nova | **Només admins**    |
| `/drink/:id/edit` | DrinkUpDel   | Editar o eliminar una beguda    | **Només admins**    |
| `/happy-hour`     | HappyHour    | Informació sobre l'Happy Hour   | Tothom              |
| `/about`          | AboutPage    | Informació sobre l'app          | Tothom              |

> **Nota sobre `:id`:** A les URLs, `:id` és un número dinàmic. Per exemple, `/drink/5` mostraria el detall de la beguda amb ID 5.

---

## 6. El sistema de rutes i protecció de pàgines

### Com funciona?

Les rutes es defineixen a `src/router/routes.js`. Cada ruta pot tenir una propietat `meta` que indica si cal autenticació:

```js
// Ruta que necessita que l'usuari estigui autenticat
{ path: '/drinks', component: DrinksPage, meta: { requiresAuth: true } }

// Ruta que necessita ser administrador
{ path: '/drink/create', component: DrinkCreate, meta: { requiresAuth: true, requiresAdmin: true } }

// Ruta pública (sense restriccions)
{ path: '/login', component: LoginPage }
```

### El guardià de navegació (`src/boot/auth.js`)

Abans de cada canvi de pàgina, aquest codi comprova els permisos:

```
L'usuari vol anar a /drinks
    ↓
Té requiresAuth? → Sí
    ↓
Està autenticat? → No → Redirigeix a /login
                → Sí → Deixa passar ✓
```

```
L'usuari vol anar a /drink/create
    ↓
Té requiresAdmin? → Sí
    ↓
És administrador? → No → Redirigeix a /error
                  → Sí → Deixa passar ✓
```

---

## 7. Com es comunica amb el backend (Axios)

El fitxer `src/boot/axios.js` configura el client HTTP que s'usa per a totes les peticions al servidor.

### Configuració bàsica

```js
const api = axios.create({ baseURL: 'http://localhost:3000' })
```

Totes les crides a l'API usaran aquesta URL base. Per exemple, `api.get('/api/products')` farà una petició a `http://localhost:3000/api/products`.

### Token automàtic

Cada vegada que es fa una petició, Axios afegeix automàticament el token d'autenticació a la capçalera HTTP:

```
Authorization: Bearer eyJhbGci...
```

Això es fa al **interceptor de peticions** configurat a `axios.js`. Gràcies a això, no cal afegir el token manualment a cada crida.

### Com fer una petició des d'un composable

```js
import { api } from 'boot/axios'

// GET — Obtenir dades
const response = await api.get('/api/products')

// POST — Enviar dades noves
const response = await api.post('/api/products', { name: 'Mojito', price: 8.5 })

// PUT — Actualitzar dades existents
const response = await api.put('/api/products/5', { price: 9.0 })

// DELETE — Eliminar
await api.delete('/api/products/5')
```

---

## 8. El sistema d'autenticació

Tota la lògica d'autenticació viu a `src/composables/useAuth.js`.

### Flux de login

```
1. L'usuari entra email + contrasenya a /login
2. Es crida api.post('/api/auth/login', { email, password })
3. El backend retorna: { token: "eyJ...", user: { id, name, email, isAdmin } }
4. El token es guarda al localStorage del navegador
5. Les dades de l'usuari es guarden al localStorage
6. L'estat reactiu isLoggedIn passa a true
7. L'usuari és redirigit a la pàgina principal
```

### Flux de logout

```
1. L'usuari fa clic al botó "Tancar sessió"
2. S'elimina el token del localStorage
3. S'eliminen les dades de l'usuari del localStorage
4. L'estat reactiu isLoggedIn passa a false
5. L'usuari és redirigit a /login
```

### Ús des d'un component Vue

```js
import { useAuth } from 'src/composables/useAuth'

const { isLoggedIn, isAdmin, setAuthState, clearAuthState } = useAuth()

// Comprovar si l'usuari està autenticat
if (isLoggedIn.value) {
  console.log('Usuari autenticat!')
}

// Comprovar si és administrador (per mostrar/amagar botons)
if (isAdmin.value) {
  console.log('És admin, pot crear/editar/eliminar')
}
```

### Estat guardat al navegador

| Clau (localStorage) | Contingut                            |
| ------------------- | ------------------------------------ |
| `user_token`        | El JWT token (cadena de text llarga) |
| `user_data`         | Les dades de l'usuari en format JSON |

> Pots veure aquests valors a les DevTools del navegador (F12) → Application → Local Storage.

---

## 9. Els Composables (la lògica de l'app)

Els composables són funcions de Vue que encapsulen lògica reutilitzable. En lloc de repetir el mateix codi a cada pàgina, l'extraiem a un composable i el reutilitzem.

### `useAuth.js` — Autenticació

```js
import { useAuth } from 'src/composables/useAuth'
const { isLoggedIn, isAdmin, setAuthState, clearAuthState } = useAuth()
```

| Propietat/Funció            | Tipus               | Descripció                           |
| --------------------------- | ------------------- | ------------------------------------ |
| `isLoggedIn`                | `ref(Boolean)`      | `true` si l'usuari té sessió activa  |
| `isAdmin`                   | `computed(Boolean)` | `true` si l'usuari és administrador  |
| `setAuthState(token, user)` | Funció              | Guarda el token i les dades al login |
| `clearAuthState()`          | Funció              | Esborra tot al logout                |

---

### `useDrinks.js` — Llista de begudes

```js
import { useDrinks } from 'src/composables/useDrinks'
const { drinks, loading, error, fetchDrinks } = useDrinks()

// Carregar les begudes
await fetchDrinks()
```

| Propietat/Funció | Tipus               | Descripció                           |
| ---------------- | ------------------- | ------------------------------------ |
| `drinks`         | `ref(Array)`        | Llista de totes les begudes          |
| `loading`        | `ref(Boolean)`      | `true` mentre es carreguen les dades |
| `error`          | `ref(String\|null)` | Missatge d'error si la petició falla |
| `fetchDrinks()`  | Funció async        | Crida l'API i omple `drinks`         |

---

### `useDrinkDetail.js` — Detall d'una beguda

```js
import { useDrinkDetail } from 'src/composables/useDrinkDetail'
const { drink, loading, error, fetchDrink } = useDrinkDetail()

// Carregar la beguda amb ID 5
await fetchDrink(5)
```

---

### `useDrinkCreate.js` — Crear una beguda

```js
import { useDrinkCreate } from 'src/composables/useDrinkCreate'
const { createDrink, loading, error } = useDrinkCreate()

// Crear una beguda nova
await createDrink({ name: 'Mojito', price: 8.5, description: '...' })
```

---

### `useLogin.js` — Formulari de login

Gestiona l'estat del formulari de login (email, contrasenya, errors de validació) i fa la crida al backend.

---

### `useRegister.js` — Formulari de registre

Gestiona l'estat del formulari de registre i fa la crida al backend per crear un nou usuari.

---

## 10. Ordres útils

```bash
# Instal·lar dependències
npm install

# Arrancar en mode desenvolupament (amb recàrrega automàtica)
npx quasar dev

# Construir per a producció
npx quasar build

# Revisar errors de codi (linting)
npm run lint

# Formatar el codi automàticament
npm run format
```

---

## 11. Preguntes freqüents

### "Em surt una pàgina en blanc o error de connexió"

El backend no està funcionant. Ves a la carpeta del backend i executa `npm run dev`. Ha d'estar al port 3000.

### "Em redirigeix sempre al login"

El token ha caducat o no existeix. Intenta fer login de nou. Els tokens caduquen al cap d'1 hora.

### "No veig els botons de crear/editar/eliminar"

El teu usuari no té permisos d'administrador. Demana a l'administrador del sistema que et doni permisos, o canvia el camp `is_admin` a `1` directament a la base de dades.

### "Error 401 a la consola del navegador"

El token no és vàlid. Tanca sessió i torna a fer login. Si persisteix, comprova que el backend tingui ben configurada la variable `JWT_SECRET`.

### "Error CORS a la consola"

El backend no accepta peticions des del teu port. El backend ha d'estar configurat per acceptar peticions de `http://localhost:9000`. Parla amb el responsable del backend.

### "On puc veure les dades del meu usuari?"

Obre les DevTools (F12) → Application → Local Storage → `http://localhost:9000`. Hi veuràs `user_token` i `user_data`.
