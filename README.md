<div align="center">

<img src="docs/icon.svg" width="88" height="88" alt="Vehicle Parking System">

# Vehicle Parking System

**See every parking spot at a glance.**

The web frontend of a vehicle parking system, written in **Vue 3**. Admins can **create and edit parking lots**, see **which spots are free or occupied**, and **list registered users**. It talks to a separate Flask API.

[![Vue](https://img.shields.io/badge/Vue-3.5-4cb3f0?style=flat-square&logo=vuedotjs&logoColor=white&labelColor=0d3a55)](package.json)
[![Vite](https://img.shields.io/badge/Vite-7-4cb3f0?style=flat-square&logo=vite&logoColor=white&labelColor=0d3a55)](vite.config.js)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-4cb3f0?style=flat-square&logo=bootstrap&logoColor=white&labelColor=0d3a55)](package.json)
[![Node](https://img.shields.io/badge/Node-20.19%2B%20or%2022.12%2B-4cb3f0?style=flat-square&logo=nodedotjs&logoColor=white&labelColor=0d3a55)](#prerequisites)

[**Backend**](https://github.com/swayam5342/vehicle-parking-system) &nbsp;&middot;&nbsp; [Screenshots](#screenshots) &nbsp;&middot;&nbsp; [Running the App](#running-the-app) &nbsp;&middot;&nbsp; [Known Limits](#known-limits)

</div>

<br>

![Parking lots overview: each lot shows its address, price and a grid of free and occupied spots](docs/lots.png)

## Table of Contents

| | |
| :--- | :--- |
| **Overview** | [Screenshots](#screenshots) &middot; [Features](#features) &middot; [Pages](#pages) |
| **Setup** | [Prerequisites](#prerequisites) &middot; [Running the App](#running-the-app) |
| **Reference** | [Known Limits](#known-limits) &middot; [Verification & Testing](#verification--testing) |

<br>

## Screenshots

All screenshots use made-up data.

| Add a parking lot | Registered users |
| :---: | :---: |
| ![Form for adding a parking lot](docs/add-lot.png) | ![Table of registered users](docs/users.png) |
| **Login** | **Profile** |
| ![Login form](docs/login.png) | ![Profile page](docs/profile.png) |

<br>

## Features

| Feature | What it means |
| :--- | :--- |
| **Lot management** | Admins add, edit and delete lots, with a name, address, PIN code, hourly price and number of spots. |
| **Spot grid** | One button per spot: green `A` is available, red `O` is occupied. |
| **Lot search** | Filter by name, address or PIN code. |
| **User list** | Admins see every registered user's email, role and PIN code. |
| **Accounts** | Register, log in, and view or edit your profile. |
| **Role checks** | The admin pages open only for accounts with the `admin` role. |

<br>

## Pages

| Route | Page | Access |
| :--- | :--- | :--- |
| `/` | Landing page | Everyone |
| `/login`, `/register` | Log in or create an account | Everyone |
| `/dashboard/home` | Parking lots | Admin |
| `/dashboard/user` | Registered users | Admin |
| `/profile`, `/edit-profile` | View and edit your profile | Logged in |
| `/logout` | Log out | Logged in |

<br>

## Prerequisites

| Requirement | When |
| :--- | :--- |
| **Node.js 20.19+ or 22.12+** | Always. |
| **Python 3.12+** | To run the backend. |
| **Redis on port 6379** | To run the backend, which uses it for caching and background jobs. |

<br>

## Running the App

**1. Start the backend**

With Redis running, in a virtual environment:

```bash
git clone https://github.com/swayam5342/vehicle-parking-system.git
cd vehicle-parking-system
pip install -r requirements.txt
python main.py
```

**2. Start the frontend, in a second terminal**

```bash
git clone https://github.com/swayam5342/vehicle-parking-system-frontend.git
cd vehicle-parking-system-frontend
npm install
npm run dev
```

**3. Log in**

Open the address Vite prints, normally `http://localhost:5173`. On first start the backend creates an admin account: `admin@parking.com` with the password `admin123`.

> [!IMPORTANT]
> The admin password is public. Change it before running this anywhere other people can reach.

> [!NOTE]
> The API address, `http://127.0.0.1:5000/api`, is set in [`src/services/api.js`](src/services/api.js). Change it there if the backend runs elsewhere.

<br>

## Known Limits

This was a course project and is archived, so these are not being fixed.

| Limit | Detail |
| :--- | :--- |
| **No booking screens** | The backend has reservation routes, but the frontend has no pages for them. |
| **Missing pages** | The admin links Search and Summary, and the user links Home, Parking and Summary, lead to the 404 page. |
| **Occupied spot details** | The popup's customer, vehicle, time and cost are blank, because the lots API does not return them. |
| **Placeholder landing page** | `/` still has template text. |

> [!WARNING]
> On Linux the build fails, because `src/App.vue` imports `Navbar.vue` and the file is named `NavBar.vue`. Correct the import to run it there.

<br>

## Verification & Testing

There are no automated tests. Check that the production build works:

```bash
npm run build
```
