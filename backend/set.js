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
    return new Promise(async(res, rej) => {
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

const writes = ['index.js', 'table.js', 'filter.js'];
const reads = [`${tempPath}routerTemplate/index.js`, `${tempPath}routerTemplate/table.js`, `${tempPath}routerTemplate/filter.js`];
async function creatCpt() {
    try {
        const exist = await exists();
        if (!exist.includes(modelPath)) {
            const files = await readFile([`${tempPath}modelTemplate.js`]);
            await writeFile([`${app}.js`], files, modelPath);
            console.log(`Successfully created ${app} model`);
        }
        if (!exist.includes(servicePath)) {
            const files = await readFile([`${tempPath}serviceTemplate.js`]);
            await writeFile([`${app}.js`], files, servicePath);
            console.log(`Successfully created ${app} service`);
        }
        const files = await readFile(reads);
        await writeFile(writes, files, routerPath, app);
        return console.log(`Successfully created ${app} routes`);
    } catch (err) {
        console.error(err);
    }
}

creatCpt();

const { exec } = require('child_process');
export default function (app) {
    exec(`node set ${app}`, (error, stdout, stderr) => {
		if (error) {
			console.error(`创建失败: ${error}`);
			return;
		}
		console.log('创建模块文件夹成功');
	});
}
