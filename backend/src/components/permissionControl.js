/**
 * 权限控制组件
 * 将对当前用户拥有的权限进行校验，如果没有，则渲染null
 */
import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import config from '../configs/config';

// 对children进行权限控制，支持两种模式，
// 一种是默认模式default，给当前组件传入权限url，对children进行权限控制
// 第二种是permissionUrl模式，给children的props增加一个permissionUrl，将会递归对所有children以及children的children进行权限控制
// 使用permissionUrl模式时可以使用level对递归最大深度进行指定，以优化性能
class PermissionControl extends Component {
	permissionControl(url, children) {
		const { permissionList = [], } = this.props;
		if (!url) return children;
		if (config.apiPrefix) url = url.replace(config.apiPrefix, '');
		return permissionList.find(p => p.uri === url) ? children : null;
	}

	taverseChildren(children, level) {
		const l = level - 1;
		if (level <= 0) return children;
		if (Array.isArray(children)) {
			return children.map(c => this.taverseChildren(c, l));
		} else if (typeof children === 'object') {
			const { props: { permissionUrl, children: pChildren } } = children;
			const com = this.permissionControl(permissionUrl, children);
			if (com) {
				try {
					children.props.children = this.taverseChildren(pChildren, l);
				} catch (error) {
					console.error('该props的children赋值错误', error);
				}
			}
			return com;
		} else return children;
	}

	render() {
		const { url, children, mode, level } = this.props;
		switch (mode) {
			case 'permissionUrl': // 从每一个元素的props里面找permissionUrl作为权限url进行对比
				return this.taverseChildren(children, level + 1);
			case 'default':
			default:
				return this.permissionControl(url, children);
		}
	}
}

PermissionControl.propTypes = {
	url: PropTypes.string,
	mode: PropTypes.string,
	level: PropTypes.number
};

export function inPermissionList(permissionList, children) {
	if (!permissionList || !permissionList.length || !children || !children.length) return [];
	return children.map(c => permissionList.find(p => p.uri === c.url) ? c.com : null);
}

// 判断不同版本号显示隐藏对应的字段
export function isReleaseVersion(permissionList = [], url) {
	let u = '';
	if (process.env.NODE_ENV !== 'production') {
		const arr = url.split('/');
		arr.splice(1, 2);
		u = arr.join('/');
	} else {
		u = url;
	}
	// return true;
	const p = permissionList.find(v => v.uri === u);
	if (!p) return false;
	const s = permissionList.find(v => v.pPermissionId === p.id);
	if (!s) return false;
	if (!s.versionCode || s.versionCode === '1.0') return true;
	else return false;
}
export function isBoliweiVersion(permissionList = [], url) {
	let u = '';
	if (process.env.NODE_ENV !== 'production') {
		const arr = url.split('/');
		arr.splice(1, 2);
		u = arr.join('/');
	} else {
		u = url;
	}
	const p = permissionList.find(v => v.uri === u);
	if (!p) return false;
	const s = permissionList.find(v => v.pPermissionId === p.id);
	if (!s) return false;
	if (s.versionCode === 'boliwei') return true;
	else return false;
}

export function checkPermissions(permissionsMap, url) {
	return permissionsMap.has(url.replace(config.apiPrefix, ''))
}

export default connect(({ app }) => ({ permissionList: app.user.permissions }))(PermissionControl);
