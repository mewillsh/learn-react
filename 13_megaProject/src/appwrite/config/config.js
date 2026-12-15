import { Client, Query, TablesDB, Storage, ID} from "appwrite";
import conf from "../../conf/conf";
class configObj {
    client = new Client()
    tableDb
    storage
    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)
        this.tableDb = new TablesDB(this.client)
        this.storage = new Storage(this.client)
    }
    async createPost({slug, title, content, featuredImage, status, userId }) {
        try {
            let result = await this.tableDb.createRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: ID.unique(),
                data: {
                    title: title,
                    content: content,
                    featuredImage: featuredImage,
                    status: status,
                    userId: userId,
                    slug: slug
                }
            })
            console.log("DB insertion Result: ",result)
            return result
        } catch (error) {
            console.log("DB insertion Error: ",error)
            return null
        }
    }

    async getPost(slug) {
        try {
            let result = await this.tableDb.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                queries:[Query.equal("slug",slug)]
            })
            console.log(slug)
            console.log("DB fetch Post Result: ",result)
            return result.rows[0] || null
        } catch (error) {
            console.log("DB fetch Post Error: ",error)
            return null
        }
    }

    async checkUnique(slug) {
        try {
            let result = await this.tableDb.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                queries:[Query.equal("slug",slug)]
            })
            return result
        } catch (error) {
            console.log("DB fetch Post Error: ",error)
            return null
        }
    }

    async getAllPost(queries = [Query.equal("status","active")]) {
        try {
            let result = await this.tableDb.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                queries : queries
            })
            console.log("DB fetch Post Results: ",result)
            return result
        } catch (error) {
            console.log("DB fetch Post Error: ",error)
            return null
        }
    }    

    async UpdatePost(rowId, { title, content, featuredImage, status,slug }) {
        try {
            let result = await this.tableDb.updateRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: rowId,
                data: {
                    title: title,
                    content: content,
                    featuredImage: featuredImage,
                    status: status,
                    slug:slug
                }
            })
            console.log(`DB post Updation Completed`)
            return result
        } catch (error) {
            console.log(`DB post Updation Error`)
            return null
        }
    }

    async DeletePost(rowId) {
        try {
            let result = await this.tableDb.deleteRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteCollectionId,
                rowId: rowId
            })
            console.log(`DB post Deleted`)
            return true
        } catch (error) {
            console.log(`DB post Deletion Error`)
            return false
        }

    }   

    async UploadPostImage(file){
        try {
            let result = await this.storage.createFile({
                bucketId:conf.appwriteBucketId,
                fileId:ID.unique(),
                file:file
            })
            console.log("Uploaded File MetaData",result)
            return result
        } catch (error) {
            console.log("Uploaded File Result",error)
        }
    }

    async DeletePostImage(fileId){
        try {
            let result = await this.storage.deleteFile({
                bucketId:conf.appwriteBucketId,
                fileId:fileId
            })
            console.log("deleted the post image")
            return true
        } catch (error) {
            console.log("DeletePostImage :: config.js Error",error)
            return false
        }
    }

    PreviewPostImage(fileId){
        try {
            let result = this.storage.getFileView({
                bucketId:conf.appwriteBucketId,
                fileId:fileId
            })
            console.log("PreviewPostImage :: config Returned Successfully")
            return result
        } catch (error) {
            console.log("PreviewPostImage :: config Error")
        }
    }
}

const configService = new configObj()

export default configService