import React from 'react';
import PropTypes from 'prop-types';
import { Icon, Switch } from 'antd';
import styles from './Layout.less';
import { config } from '../../configs';
import logo from '../../assets/logo.png';
import Menus from './Menu';

const Sider = ({ siderFold, darkTheme, location, changeTheme, navOpenKeys, changeOpenKeys, selectedKeys, changeSelectKeys, menu, user }) => {
  const menusProps = {
    menu,
    siderFold,
    darkTheme,
    location,
    navOpenKeys,
    changeOpenKeys,
    selectedKeys,
	  changeSelectKeys,
  };
  return (
    <div>
      <div className={styles.logo}>
        <img alt={'logo'} src={user.sysLogo ? `/${user.sysLogo}` : logo} />
        {siderFold ? '' : <span>{user.sysName || config.name}</span>}
      </div>
      <Menus {...menusProps} />
      {/* {!siderFold ? <div className={styles.switchtheme}>
        <span><Icon type="bulb" />Switch Theme</span>
        <Switch onChange={changeTheme} defaultChecked={darkTheme} checkedChildren="Dark" unCheckedChildren="Light" />
      </div> : ''} */}
    </div>
  );
};

Sider.propTypes = {
  menu: PropTypes.array,
  siderFold: PropTypes.bool,
  darkTheme: PropTypes.bool,
  location: PropTypes.object,
  changeTheme: PropTypes.func,
  navOpenKeys: PropTypes.array,
  changeOpenKeys: PropTypes.func,
  selectedKeys: PropTypes.array,
	changeSelectKeys: PropTypes.func,
};

export default Sider;
