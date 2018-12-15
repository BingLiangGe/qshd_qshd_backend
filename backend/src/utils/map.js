/**
 * 高德组件依赖，可能还包括高德api的特性扩展
 */
import { amapKey } from '../configs/config';
import { randomStr } from './util';

const key = randomStr();
const mapApiUrl = `http://webapi.amap.com/maps?v=1.4.11&key=${amapKey}&callback=${key}&plugin=AMap.Riding&plugin=AMap.GraspRoad&plugin=AMap.Autocomplete`;//v=1.3
const mapUi = 'http://webapi.amap.com/ui/1.0/main-async.js'

let scriptOnload = false;

const onloadFun = [];

const UIscript = document.createElement('script');
UIscript.src = mapUi;
UIscript.async = 'async';

const script = document.createElement('script');
script.src = mapApiUrl;
script.async = 'async';

window[key] = () => {
	scriptOnload = true;
	onloadFun.forEach(fun => fun());
};
document.body.appendChild(UIscript);
document.body.appendChild(script);

export default function mapOnLoad(callback) {
	if (scriptOnload) callback();
	else onloadFun.push(callback);
}

export function isMapOnLoad() {
	return scriptOnload;
}
