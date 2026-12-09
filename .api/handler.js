
// Files Imports
import Express from "express";
import * as API_000 from "./../api/auth/login.ts";
import * as API_012 from "./../api/auth/signup.ts";
import * as API_024 from "./../api/auth/verify.ts";
import * as API_036 from "./../api/lib/client.ts";
import * as configure from "@api/configure";

// API_000|default |use     |/api/auth/login     |100_api_100_auth_100_login_010
// API_000|AUTH    |use     |/api/auth/login     |100_api_100_auth_100_login_011
// API_000|CRUD    |use     |/api/auth/login     |100_api_100_auth_100_login_012
// API_000|USE     |use     |/api/auth/login     |100_api_100_auth_100_login_020
// API_000|PING    |get     |/api/auth/login     |100_api_100_auth_100_login_021
// API_000|GET     |get     |/api/auth/login     |100_api_100_auth_100_login_030
// API_000|POST    |post    |/api/auth/login     |100_api_100_auth_100_login_040
// API_000|ACTION  |post    |/api/auth/login     |100_api_100_auth_100_login_041
// API_000|PATCH   |patch   |/api/auth/login     |100_api_100_auth_100_login_050
// API_000|PUT     |put     |/api/auth/login     |100_api_100_auth_100_login_060
// API_000|DELETE  |delete  |/api/auth/login     |100_api_100_auth_100_login_070
// API_000|ERROR   |use     |/api/auth/login     |100_api_100_auth_100_login_120
// API_012|default |use     |/api/auth/signup    |100_api_100_auth_100_signup_010
// API_012|AUTH    |use     |/api/auth/signup    |100_api_100_auth_100_signup_011
// API_012|CRUD    |use     |/api/auth/signup    |100_api_100_auth_100_signup_012
// API_012|USE     |use     |/api/auth/signup    |100_api_100_auth_100_signup_020
// API_012|PING    |get     |/api/auth/signup    |100_api_100_auth_100_signup_021
// API_012|GET     |get     |/api/auth/signup    |100_api_100_auth_100_signup_030
// API_012|POST    |post    |/api/auth/signup    |100_api_100_auth_100_signup_040
// API_012|ACTION  |post    |/api/auth/signup    |100_api_100_auth_100_signup_041
// API_012|PATCH   |patch   |/api/auth/signup    |100_api_100_auth_100_signup_050
// API_012|PUT     |put     |/api/auth/signup    |100_api_100_auth_100_signup_060
// API_012|DELETE  |delete  |/api/auth/signup    |100_api_100_auth_100_signup_070
// API_012|ERROR   |use     |/api/auth/signup    |100_api_100_auth_100_signup_120
// API_024|default |use     |/api/auth/verify    |100_api_100_auth_100_verify_010
// API_024|AUTH    |use     |/api/auth/verify    |100_api_100_auth_100_verify_011
// API_024|CRUD    |use     |/api/auth/verify    |100_api_100_auth_100_verify_012
// API_024|USE     |use     |/api/auth/verify    |100_api_100_auth_100_verify_020
// API_024|PING    |get     |/api/auth/verify    |100_api_100_auth_100_verify_021
// API_024|GET     |get     |/api/auth/verify    |100_api_100_auth_100_verify_030
// API_024|POST    |post    |/api/auth/verify    |100_api_100_auth_100_verify_040
// API_024|ACTION  |post    |/api/auth/verify    |100_api_100_auth_100_verify_041
// API_024|PATCH   |patch   |/api/auth/verify    |100_api_100_auth_100_verify_050
// API_024|PUT     |put     |/api/auth/verify    |100_api_100_auth_100_verify_060
// API_024|DELETE  |delete  |/api/auth/verify    |100_api_100_auth_100_verify_070
// API_024|ERROR   |use     |/api/auth/verify    |100_api_100_auth_100_verify_120
// API_036|default |use     |/api/lib/client     |100_api_100_lib_100_client_010
// API_036|AUTH    |use     |/api/lib/client     |100_api_100_lib_100_client_011
// API_036|CRUD    |use     |/api/lib/client     |100_api_100_lib_100_client_012
// API_036|USE     |use     |/api/lib/client     |100_api_100_lib_100_client_020
// API_036|PING    |get     |/api/lib/client     |100_api_100_lib_100_client_021
// API_036|GET     |get     |/api/lib/client     |100_api_100_lib_100_client_030
// API_036|POST    |post    |/api/lib/client     |100_api_100_lib_100_client_040
// API_036|ACTION  |post    |/api/lib/client     |100_api_100_lib_100_client_041
// API_036|PATCH   |patch   |/api/lib/client     |100_api_100_lib_100_client_050
// API_036|PUT     |put     |/api/lib/client     |100_api_100_lib_100_client_060
// API_036|DELETE  |delete  |/api/lib/client     |100_api_100_lib_100_client_070
// API_036|ERROR   |use     |/api/lib/client     |100_api_100_lib_100_client_120

export const handler = Express();
configure.handlerBefore?.(handler);
API_000.default && handler.use("/api/auth/login", API_000.default);
API_000.AUTH && handler.use("/api/auth/login", API_000.AUTH);
API_000.CRUD && handler.use("/api/auth/login", API_000.CRUD);
API_000.USE && handler.use("/api/auth/login", API_000.USE);
API_000.PING && handler.get("/api/auth/login", API_000.PING);
API_000.GET && handler.get("/api/auth/login", API_000.GET);
API_000.POST && handler.post("/api/auth/login", API_000.POST);
API_000.ACTION && handler.post("/api/auth/login", API_000.ACTION);
API_000.PATCH && handler.patch("/api/auth/login", API_000.PATCH);
API_000.PUT && handler.put("/api/auth/login", API_000.PUT);
API_000.DELETE && handler.delete("/api/auth/login", API_000.DELETE);
API_000.ERROR && handler.use("/api/auth/login", API_000.ERROR);
API_012.default && handler.use("/api/auth/signup", API_012.default);
API_012.AUTH && handler.use("/api/auth/signup", API_012.AUTH);
API_012.CRUD && handler.use("/api/auth/signup", API_012.CRUD);
API_012.USE && handler.use("/api/auth/signup", API_012.USE);
API_012.PING && handler.get("/api/auth/signup", API_012.PING);
API_012.GET && handler.get("/api/auth/signup", API_012.GET);
API_012.POST && handler.post("/api/auth/signup", API_012.POST);
API_012.ACTION && handler.post("/api/auth/signup", API_012.ACTION);
API_012.PATCH && handler.patch("/api/auth/signup", API_012.PATCH);
API_012.PUT && handler.put("/api/auth/signup", API_012.PUT);
API_012.DELETE && handler.delete("/api/auth/signup", API_012.DELETE);
API_012.ERROR && handler.use("/api/auth/signup", API_012.ERROR);
API_024.default && handler.use("/api/auth/verify", API_024.default);
API_024.AUTH && handler.use("/api/auth/verify", API_024.AUTH);
API_024.CRUD && handler.use("/api/auth/verify", API_024.CRUD);
API_024.USE && handler.use("/api/auth/verify", API_024.USE);
API_024.PING && handler.get("/api/auth/verify", API_024.PING);
API_024.GET && handler.get("/api/auth/verify", API_024.GET);
API_024.POST && handler.post("/api/auth/verify", API_024.POST);
API_024.ACTION && handler.post("/api/auth/verify", API_024.ACTION);
API_024.PATCH && handler.patch("/api/auth/verify", API_024.PATCH);
API_024.PUT && handler.put("/api/auth/verify", API_024.PUT);
API_024.DELETE && handler.delete("/api/auth/verify", API_024.DELETE);
API_024.ERROR && handler.use("/api/auth/verify", API_024.ERROR);
API_036.default && handler.use("/api/lib/client", API_036.default);
API_036.AUTH && handler.use("/api/lib/client", API_036.AUTH);
API_036.CRUD && handler.use("/api/lib/client", API_036.CRUD);
API_036.USE && handler.use("/api/lib/client", API_036.USE);
API_036.PING && handler.get("/api/lib/client", API_036.PING);
API_036.GET && handler.get("/api/lib/client", API_036.GET);
API_036.POST && handler.post("/api/lib/client", API_036.POST);
API_036.ACTION && handler.post("/api/lib/client", API_036.ACTION);
API_036.PATCH && handler.patch("/api/lib/client", API_036.PATCH);
API_036.PUT && handler.put("/api/lib/client", API_036.PUT);
API_036.DELETE && handler.delete("/api/lib/client", API_036.DELETE);
API_036.ERROR && handler.use("/api/lib/client", API_036.ERROR);
configure.handlerAfter?.(handler);
