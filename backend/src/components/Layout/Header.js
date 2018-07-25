import React from 'react';
import PropTypes from 'prop-types';
import { Menu, Icon, Popover } from 'antd';
import styles from './Header.less';
import Menus from './Menu';
import ProductSelect from '../productSelect';

const SubMenu = Menu.SubMenu;

const comObj = {
	productSelect: ProductSelect
};

const Header = ({
	user,
	handleClickMenu,
	switchSider,
	siderFold,
	isNavbar,
	menuPopoverVisible,
	location,
	switchMenuPopover,
	navOpenKeys,
	changeOpenKeys,
	selectedKeys,
	changeSelectKeys,
	menu,
	showInHeader,
	isRelease,
}) => {
	const menusProps = {
		menu,
		siderFold: false,
		darkTheme: false,
		isNavbar,
		handleClickNavMenu: switchMenuPopover,
		location,
		navOpenKeys,
		changeOpenKeys,
		selectedKeys,
		changeSelectKeys,

	};
	return (
		<div className={styles.header}>
			{isNavbar
				? <Popover
					placement="bottomLeft"
					onVisibleChange={switchMenuPopover}
					visible={menuPopoverVisible}
					overlayClassName={styles.popovermenu}
					trigger="click"
					content={<Menus {...menusProps} />}
				>
					<div className={styles.button}>
						<Icon type="bars" />
					</div>
				</Popover>
				: <div className={styles.button} onClick={switchSider}>
					<Icon type={siderFold ? 'menu-unfold' : 'menu-fold'} />
				</div>}
			<div className={styles.content}>
				{showInHeader.map((k, i) => {
					const Com = comObj[k];
					return <Com key={i} />;
				})}
			</div>
			<div className={styles.rightWarpper}>
				{/* <div className={styles.button}>
					<Icon type="mail" />
				</div> */}
				<Menu mode="horizontal" onClick={handleClickMenu}>
					<SubMenu
						style={{ float: 'right' }}
						title={
							<span>
								<Icon type="user" />
								{user.username}
							</span>
						}
					>
						{/* <Menu.Item key="setting">
							个人设置
						</Menu.Item>
						<Menu.Item key="logout">
							退出
						</Menu.Item> */}
						<Menu.Item key="setting">
							个人设置
						</Menu.Item>
						{/* {isRelease && <Menu.Item key="info">
							分润信息
						</Menu.Item>} */}
						<Menu.Item key="logout">
							退出
						</Menu.Item>
					</SubMenu>
				</Menu>
			</div>
		</div>
	);
};

Header.propTypes = {
	menu: PropTypes.array,
	user: PropTypes.object,
	logout: PropTypes.func,
	switchSider: PropTypes.func,
	siderFold: PropTypes.bool,
	isNavbar: PropTypes.bool,
	menuPopoverVisible: PropTypes.bool,
	location: PropTypes.object,
	switchMenuPopover: PropTypes.func,
	navOpenKeys: PropTypes.array,
	changeOpenKeys: PropTypes.func,
	selectedKeys: PropTypes.array,
	changeSelectKeys: PropTypes.func,
};

export default Header;
