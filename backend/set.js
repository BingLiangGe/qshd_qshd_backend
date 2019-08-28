/**
 * node在v7.0.0以上版本才支持async/await
 * 要求node>=v7.0.0
 */

const fs = require('fs');
const moment = require('moment');
const app = process.argv.pop();
const routerPath = 'src/routes/';
const modelPath = 'src/models/';
const servicePath = 'src/services/';
const tempPath = 'src/template/';
const author = require('os').homedir().split('/').pop();

// 检测是否存在文件夹
const exists = function () {
    return new Promise(async (res, rej) => {
        const paths = [];
        try {
            fs.existsSync(routerPath + app) ? null : mkdir(routerPath);
            fs.existsSync(modelPath + app) ? paths.push[modelPath] : null;
            fs.existsSync(servicePath + app) ? paths.push[servicePath] : null;
            res(paths);
        } catch (err) {
            rej(err);
        }
    });
};

// 建立文件夹
const mkdir = function (path) {
    fs.mkdirSync(path + app, (err) => {
        if (err) return err;
    });
};

// 读取模板文件内容，并替换为目标组件
const readFile = function (readArr) {
    return new Promise((res) => {
        const files = [];
        for (const a of readArr) {
            let text = fs.readFileSync(a).toString();
            text = text.replace(/appAuthor/g, author)
                .replace(/appTime/g, moment().format('YYYY/MM/DD'))
                .replace(/appNamEapp/g, app);
            files.push(text);
        }
        res(files);
    });
};

// 生成文件，并填入之前读取的文件内容
const writeFile = function (writesArr, files, path, file) {
    return new Promise((res, rej) => {
        (async function () {
            for (let i = 0; i < writesArr.length; i++) {
                await fs.writeFile(`${path}${file || ''}/${writesArr[i]}`, files[i], (err) => {
                    if (err) rej(err);
                });
            }
            res('succ');
        }());
    });
};

// 读取模板文件内容，并替换为目标组件
const readRouterFile = function (path) {
    return new Promise((res) => {
        let text = fs.readFileSync(path).toString();
        const router =
            `{
            \t\tpath: '${app}',
            \t\tgetComponent(nextState, cb) {
            \t\t\tpathChange = false;
            \t\t\trequire.ensure([], require => {
            \t\t\t\tregisterModel(app, require('./models/${app}'));
            \t\t\t\tif (!pathChange) {
            \t\t\t\t\tcb(null, require('./routes/${app}'));
            \t\t\t\t}
            \t\t\t}, '${app}');
            \t\t},
            \t},
            \t{/***/},`;
        text = text.replace(/{\/\*\*\*\/},/g, router);
        res(text);
    });
};

const writes = ['index.js', 'table.js', 'filter.js'];
const reads = [`${tempPath}routerTemplate/index.js`, `${tempPath}routerTemplate/table.js`, `${tempPath}routerTemplate/filter.js`];
async function creatCpt() {
    try {
        const exist = await exists();
        // 创建model
        if (!exist.includes(modelPath)) {
            const files = await readFile([`${tempPath}modelTemplate.js`]);
            await writeFile([`${app}.js`], files, modelPath);
            console.log(`Successfully created ${app} model`);
        }
        // 创建service
        if (!exist.includes(servicePath)) {
            const files = await readFile([`${tempPath}serviceTemplate.js`]);
            await writeFile([`${app}.js`], files, servicePath);
            console.log(`Successfully created ${app} service`);
        }
        // 创建router文件夹
        const files = await readFile(reads);
        await writeFile(writes, files, routerPath, app);

        // 构建路由
        const routerFile = await readRouterFile('src/router.js');
        await writeFile(['router.js'], [routerFile], 'src/');

        return console.log(`Successfully created ${app} routes`);
    } catch (err) {
        console.error(err);
    }
}

creatCpt();
