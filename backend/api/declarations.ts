/**
 * This file contains the declarations used throughout the backend of
 * SmorgasBoard.
 *
 * @remarks
 * They are all declared and exported here to avoid redeclaring or re-importing
 * variables.
 *
 * @module
 *
 * @author Radioactive.exe
 *   {@link https://github.com/radioactive-exe | GitHub Profile}
 */

/** File Header Delimiter. */

import fs from "fs";
import path from "path";
import url from "url";

import type { SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@supabase/supabase-js";
import cors from "cors";
import express from "express";

/** Ensures CORS only allows requests from these origins. */
const allowedOrigins: string[] = [
    "https://smorgasboard.irradiated.dev",
    "https://smorgasboard-nightly.irradiated.dev",
    process.env.ORIGIN_URL ?? "",
].filter(Boolean);

export {
    SupabaseClient,
    allowedOrigins,
    cors,
    createClient,
    express,
    fs,
    path,
    url,
};
