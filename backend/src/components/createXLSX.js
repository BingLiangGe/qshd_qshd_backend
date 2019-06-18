/**
 * create time: 18/6/2019
 * author: Peng
 */


import XLSX from "xlsx"
import { message } from "antd"


/**
 * 
 * @param {Array} xlsxArr
 * 例子: 
 *  表头
 *  const headers = ['id', 'name', 'age', 'country'];
 *  表格数据
 *  const data = [
 *      {
 *          id: '1',
 *          name: 'test1',
 *          age: '30',
 *          country: 'China',
 *      },
 *  ];
 * @param {String} outputName
 * default = "output"
 */
export const createXLSX = ({ xlsxArr = [], outputName = "output" }) => {
    if (!xlsxArr.length) {
        message.warning("需要下载的数据为空")
        return
    }
    const headers = Object.keys(xlsxArr[0])
    const newHeaders = headers
        .map((v, i) => Object.assign({}, { v: v, position: String.fromCharCode(65 + i) + 1 }))
        .reduce((prev, next) => Object.assign({}, prev, { [next.position]: { v: next.v } }), {});

    const newData = xlsxArr
        .map((v, i) => headers.map((k, j) => Object.assign({}, { v: v[k], position: String.fromCharCode(65 + j) + (i + 2) })))
        .reduce((prev, next) => prev.concat(next))
        .reduce((prev, next) => Object.assign({}, prev, { [next.position]: { v: next.v } }), {});
    const output = Object.assign({}, newHeaders, newData);
    // 获取所有单元格的位置
    const outputPos = Object.keys(output);
    // 计算出范围
    const ref = outputPos[0] + ':' + outputPos[outputPos.length - 1];

    // 构建 workbook 对象
    const workbook = {
        SheetNames: ['mySheet'],
        Sheets: {
            'mySheet': Object.assign({}, output, { '!ref': ref })
        }
    };

    // 导出 Excel
    XLSX.writeFile(workbook, outputName + '.xlsx')
}