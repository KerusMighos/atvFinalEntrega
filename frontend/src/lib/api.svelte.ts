// src/lib/api.ts
import { dev } from "$app/environment";
import type { MainServer } from "@backend/http/MainServer";
import { treaty, type Treaty } from "@elysiajs/eden";
import { getAuthStatus, type AuthStatus } from "./auth.svelte";

const url = dev ? "http://localhost:5173" : "http://backend:8080";




export function getApi() {

  const authStatus = getAuthStatus();

  if (authStatus === null) {

    return treaty<MainServer>(url);

  } else {

    return treaty<MainServer>(url, {
      headers: {
        "authorization": authStatus.authorizationToken
      }
    });
  }
}

