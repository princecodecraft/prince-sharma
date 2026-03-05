import {v2 as cloudinary} from "cloudinary"
import {config} from "../index.js"

cloudinary.config({
    cloud_name: config.get("cloudinaryCloudName"),
    api_key: config.get("cloudinaryApiKey"),
    api_secret: config.get("cloudinaryApiSecret")
})

export default cloudinary