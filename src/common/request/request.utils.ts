import { Op } from 'sequelize'
export type TOptional = {
  isSkipCountModel?: boolean;
  includeObj?: any;
  where?: any;
};
export async function pagination(
    page: any,
    limit: any,
    model: any,
    paginateWhere: any,
    options?: TOptional
): Promise<any> {
    const convertedWhere: any = paginateWhere ? { where: paginateWhere } : {}

    if (options?.includeObj) {
        convertedWhere['include'] = options.includeObj
    }
    if (options?.where) {
        convertedWhere['where'] = options.where
    }

    const total = await model.count({ ...convertedWhere })
    const pageCount = Math.ceil(total / limit)
    const start = (page - 1) * limit + 1
    let end = start + limit - 1
    if (end > total) end = total

    const pagination = {
        total,
        pageCount,
        start,
        end,
        limit,
        nextPage: 0,
        prevPage: 0,
    }

    if (page < pageCount) pagination.nextPage = page + 1
    if (page > 1) pagination.prevPage = page - 1

    return pagination
}

export async function prepareRequest(
    queryObj: any = {},
    model: any,
    options?: TOptional
): Promise<any> {
    const page = parseInt(queryObj.page) || 1
    const limit = parseInt(queryObj.limit) || 100
    const sort = queryObj.sort
    let select = queryObj.select
    const search = queryObj.search
    const filter = queryObj.filter

    // search - хайх гэж буй утга
    // searchField - хайх талбарын нэр
    const filterFieldName = queryObj.search ? queryObj.searchField : 'name'

    let filterWhere: any = {}
    // const filterWhere = search
    //   ? { [filterFieldName]: { [Op.like]: `%${search}%` } }
    //   : {};

    if (search) {
        filterWhere = { [filterFieldName]: { [Op.like]: `%${search}%` } }
    } else {
        filterWhere = {}
    }

    if (filter) {
    // Parse the filter string into key-value pairs
        const filterParams = filter
            .replace(/[()]/g, '') // Remove parentheses
            .split(',') // Split by commas
            .map((pair: any) => pair.split(':').map((s: any) => s.trim())) // Split by colon and trim spaces

        // Construct the filterWhere clause dynamically
        filterParams.forEach(([key, value]: any) => {
            filterWhere[key] = { [Op.eq]: value }
        })
    }

    const paginate = await pagination(page, limit, model, filterWhere, options)

    if (select) select = select.split(' ');
    [
        'select',
        'sort',
        'page',
        'limit',
        'search',
        'searchField',
        'filter',
    ].forEach((el) => delete queryObj[el])

    const whereClause = { ...queryObj }

    const query = {
        offset: paginate.start - 1,
        limit,
        where: { ...whereClause, ...filterWhere },
        attributes: {},
        order: '',
        search: {},
    }

    if (select) query.attributes = select
    if (sort) {
        query.order = sort
            .split(' ')
            .map((el: any) => [
                el.charAt(0) === '-' ? el.substring(1) : el,
                el.charAt(0) === '-' ? 'DESC' : 'ASC',
            ])
    }

    if (search) query.search = search
    // console.log('queryObj', queryObj)
    return { query, paginate }
}
