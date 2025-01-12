export async function saveModel(model: any, newData: any) {
    const data = await model.create(newData)
    if (!data) return { data: null, success: false, statusCode: 500 }
    return { data, success: true, statusCode: 201 }
}

export async function updateModel(model: any, where: any, newData: any) {
    const updatedModel = await model.update({ ...newData }, { ...where })
    const { success, message } = await isExist(updatedModel)
    const statusCode = await calcStatusCode(updatedModel, success)
    // if (!success) return { success, message, statusCode };
    return { success, statusCode, message }
}

export async function deleteModel(model: any, where: any) {
    const foundModel = await model.findOne({ ...where })
    const { success, message } = await isExist(foundModel)
    const statusCode = await calcStatusCode(foundModel, success)
    if (!success) return { success, message, statusCode }
    await foundModel.destroy()
    return { success, statusCode, message: 'устгагдлаа!' }
}

export async function restoreModel(model: any, where: any) {
    const restoredModel = await model.restore({ ...where })
    const { success, message } = await isExist(restoredModel)
    const statusCode = await calcStatusCode(restoredModel, success)
    if (!success) return { success, message, statusCode }
    return {
        success,
        statusCode,
        message: 'устгагдсан өгөгдөл сэргээгдлээ!',
        restoredModel,
    }
}

export async function getModel(
    model: any,
    where: any,
    excludeList = {}
): Promise<any> {
    const foundModel = await model.findOne({ ...where })
    const { success, message } = await isExist(foundModel)
    const statusCode = await calcStatusCode(foundModel, success)
    const data = foundModel ? foundModel.dataValues : null
    return { success, statusCode, message, data }
}

export async function getModels(model: any, where = {}) {
    const foundModels = await model.findAll(where)
    const { success, message } = await isExist(foundModels)
    const statusCode = await calcStatusCode(foundModels, success)
    if (!success) return { success, message, statusCode }
    return { success, statusCode, message, data: foundModels }
}

type Texist = {
  message: string;
  success: boolean;
};
export async function isExist(
    foundModel: any,
    message = 'Ийм модел оршин байгаа'
): Promise<Texist> {
    if (!foundModel || foundModel[0] === 0) {
        return { message: 'ийм өгөгдөл олдсонгүй', success: false }
    }
    return { success: true, message }
}

export async function calcStatusCode(
    foundModel: any,
    success: boolean
): Promise<number> {
    if (!foundModel) return 404
    else if (!success) return 500
    else return 200
}
