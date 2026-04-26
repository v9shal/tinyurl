import prismaConfig from "../prisma.config";

export const createLink = async (req: Request, res: Response): Promise<any> => {
    // validate the request - check if data is present and the URL is a valid URL format
    // check if the original URL already exists in the db to avoid duplicates
    // generate the shortUrl using a mechanism
    // check for collision on the shortUrl - if it exists, regenerate
    // store it in the db
    // store it in redis with a TTL of 1 hour
    // return success
}
export const deleteLink = async (req: Request, res: Response): Promise<any> => {
    // take the link id from route params (e.g. /links/:id)
    // get the userId from auth middleware (do NOT trust userId from the body)
    // check if the link exists in the db - if not, return 404
    // check if the authenticated userId matches the link's owner userId - if not, return 403
    // delete the link from the db
    // delete the link from redis cache to avoid stale data
    // return success
}
export const updateLink = async (req: Request, res: Response): Promise<any> => {
    // take the link id from route params (e.g. /links/:id)
    // get the userId from auth middleware (do NOT trust userId from the body)
    // check if the link exists in the db - if not, return 404
    // check if the authenticated userId matches the link's owner userId - if not, return 403
    // validate the new URL format if a URL is being updated
    // partially update only the fields that are provided in the request (patch)
    // invalidate or update the redis cache for this link
    // return success
}