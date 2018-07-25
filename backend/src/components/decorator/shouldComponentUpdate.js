/**
 * 利用shouldComponentUpdate进行优化
 */
import _ from 'lodash';

export default function shouldComponentUpdate(target) {
	target.prototype.shouldComponentUpdate = function scu(nextProps, nextState) {
		return !equal(this.props, nextProps) || !equal(this.state, nextState);
	};
}

export function equal(val, other) {
	if (_.isObject(val)) {
		const k = Object.keys(val);
		const ok = Object.keys(other);
		if (k.length !== ok.length) {
			return false;
		} else {
			return !k.some(i => val[i] !== other[i]);
		}
	} else return val == other;
}
