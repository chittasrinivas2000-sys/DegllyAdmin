export const convertObjectToArray = (obj: any) => {
    const arr = [];

    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            arr.push(obj[key]);
        }
    }

    return arr;
}