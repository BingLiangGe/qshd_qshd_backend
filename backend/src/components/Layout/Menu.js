import React from 'react';
import PropTypes from 'prop-types';
import { Menu, Icon } from 'antd';
import { Link } from 'dva/router';
import { arrayToTree, queryArray } from '../../configs';
import pathToRegexp from 'path-to-regexp';

const Menus = ({ siderFold, darkTheme, location, handleClickNavMenu, navOpenKeys, selectedKeys, changeOpenKeys, changeSelectKeys, menu }) => {
	// 生成树状
	const menuTree = arrayToTree(menu.filter(_ => _.mpid !== -1), 'id', 'mpId');
	const levelMap = {};
	// 递归生成菜单
	const getMenus = (menuTreeN, siderFoldN) => {
		return menuTreeN.map(item => {
			if (item.children) {
				if (item.mpid) {
					levelMap[item.id] = item.mpid;
				}
				return (
					<Menu.SubMenu
						key={item.id}
						title={<span>
							{item.icon && <Icon type={item.icon} />}
							{(!siderFoldN || menuTree.indexOf(item) < 0) && item.name}
						</span>}
					>
						{getMenus(item.children, siderFoldN)}
					</Menu.SubMenu>
				);
			}
			return (
				<Menu.Item key={item.id}>
					<Link to={item.router}>
						{item.icon && <Icon type={item.icon} />}
						{(!siderFoldN || menuTree.indexOf(item) < 0) && item.name}
					</Link>
				</Menu.Item>
			);
		});
	};
	const menuItems = getMenus(menuTree, siderFold);

	const onOpenChange = (openKeys) => {
		changeOpenKeys(openKeys);
	};

	const onSelect = ({ selectedKeys }) => {
		changeSelectKeys(selectedKeys);
	}

	const menuProps = !siderFold ? {
		onOpenChange,
		openKeys: navOpenKeys,
		selectedKeys
	} : {};


	// 寻找选中路由
	// let currentMenu;
	// let defaultSelectedKeys;
	// let openKeys = navOpenKeys.concat();
	// for (const item of menu) {
	// 	if (item.router && (`${location.pathname}/`).includes(`${item.router}/`)) {
	// 		currentMenu = item;
	// 		break;
	// 	}
	// }

	// const getPathArray = (array, current, pid, id) => {
	// 	const result = [String(current[id])];
	// 	const getPath = (item) => {
	// 		if (item && item[pid]) {
	// 			result.unshift(String(item[pid]));
	// 			getPath(queryArray(array, item[pid], id));
	// 		}
	// 	};
	// 	getPath(current);
	// 	return result;
	// };
	// if (currentMenu) {
	// 	defaultSelectedKeys = getPathArray(menu, currentMenu, 'mpId', 'id');
	// 	openKeys.push(currentMenu.mpId.toString());
	// 	openKeys = Array.from(new Set(openKeys));
	// }

	return (
		<Menu
			{...menuProps}
			mode={siderFold ? 'vertical' : 'inline'}
			theme={darkTheme ? 'dark' : 'light'}
			onClick={handleClickNavMenu}
			// openKeys={openKeys}
			onSelect={onSelect}
		>
			{menuItems}
		</Menu>
	);
};

Menus.propTypes = {
	menu: PropTypes.array,
	siderFold: PropTypes.bool,
	darkTheme: PropTypes.bool,
	location: PropTypes.object,
	isNavbar: PropTypes.bool,
	handleClickNavMenu: PropTypes.func,
	navOpenKeys: PropTypes.array,
	changeOpenKeys: PropTypes.func,
};

export default Menus;
