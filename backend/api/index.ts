/**
 * The main module that handles all calls to the backend. All main routes are
 * here, along with the Supabase Client and Express app setup, and any other
 * needed steps like the dotenv configuration.
 *
 * @module
 *
 * @author Radioactive.exe
 *   {@link https://github.com/radioactive-exe | GitHub Profile}
 */

/** File Header Delimiter. */

// ! Get the dotenv configuration out of the way immediately
import "dotenv/config";

import type { SupabaseClient } from "./declarations.js";

import {
    allowedOrigins,
    cors,
    createClient,
    express,
    path,
    url,
} from "./declarations.js";

const app = express();
const port = 3003;

/** Implements CORS to only allow the origins in {@link allowedOrigins}. */
const _corsHandler = app.use(
    cors({
        // eslint-disable-next-line jsdoc/require-jsdoc
        origin: (origin, callback) => {
            console.log("Incoming Origin:", JSON.stringify(origin));
            console.log("Allowed Origins:", allowedOrigins);

            // ? If there is no origin (Postman or similar), or if the origin is
            // ? a valid one.
            if (!origin || allowedOrigins.includes(origin)) {
                // ? Then everything is well, continue
                callback(null, true);
            } else {
                // ? Otherwise, this isn't an allowed origin, so disallow the
                // ? request.
                callback(new Error(`Origin ${origin} not allowed by CORS`));
            }
        },
        credentials: true,
    }),
);

import apiRouter from "./routers/api_router.js";
import databaseRouter from "./routers/database_router.js";
import definitionsRouter from "./routers/definitions_router.js";

/**
 * The Supabase client created for use throughout the backend.
 *
 * @see {@link SupabaseClient}
 */
const supabase: SupabaseClient = createClient(
    process.env.SUPABASE_URL ?? "",
    process.env.SUPABASE_KEY ?? "",
);

const __filename = url.fileURLToPath(import.meta.url);
/** The current directory as a filepath. */
const __dirname = path.dirname(__filename);

app.use(express.json());

/** Routes all calls to the Definitions route directly to that handler. */
const _definitionsHandler = app.use("/definitions/", definitionsRouter);
/** Routes all calls to the Database directly to that handler. */
const _databaseHandler = app.use("/smorgasbase/", databaseRouter);
/** Routes all calls to the external API route directly to that handler. */
const _apiHandler = app.use("/api/", apiRouter);

/**
 * A simple (and incredibly primitive) page for when this backend is somehow
 * accessed or the page is landed upon/requested.
 */
const _baseResponse = app.get(
    "/",
    (_req: express.Request, res: express.Response) => {
        res.sendFile(path.join(__dirname + "/../public/index.html"));
    },
);

/** Begins the listening for all requests! */
const _listener = app.listen(port, () =>
    console.log(
        `SmorgasBoard listening on SmorgasPort ${port}! (Get it? Cuz... SmorgasBoa- eh whatever)`,
    ),
);

export default app;
export { supabase };
