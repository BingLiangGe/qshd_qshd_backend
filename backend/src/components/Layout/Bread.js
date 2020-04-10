import React from 'react';
import PropTypes from 'prop-types';
import { Breadcrumb, Icon } from 'antd';
import { Link, browserHistory } from 'dva/router';
import styles from './Bread.less';
import pathToRegexp from 'path-to-regexp';
import { queryArray } from '../../configs';
import { getUrlkey } from "@/utils/util"

function exec(pathname, menu) {
    if (!pathname || pathname === '/') return null;
    let current;
    for (const index in menu) {
        if (menu[index].router && pathToRegexp(menu[index].router).exec(pathname)) {
            current = menu[index];
            break;
        }
    }

    if (!current) current = exec(pathname.replace(/\/[^/]+$/, ''), menu);

    return current;
}

const Bread = ({ menu, secondBread }) => {
    let exception = null;
    if (location.pathname === '/setting') {
        exception = (<span>账号设置</span>);
    }
    else if (pathToRegexp('/otaDeviceList/:id').exec(location.pathname)) {
        exception = (<span>日志列表</span>);
    }
    else if (location.pathname === '/shareBenefitInfo') {
        exception = (<span>分润信息</span>);
    }
    else if (pathToRegexp('/recordList/:mouth').exec(location.pathname.split("?")[0])) {
        let pathArr = location.pathname.split("/")
        let date = new Date(parseInt(pathArr[pathArr.length - 1]))
        const M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1);
        exception = (<span>{M}月返点详情</span>)
    } else if (pathToRegexp('/recordList/:mouth/:id').exec(location.pathname.split("?")[0])) {
        let pathArr = location.pathname.split("/")
        const mouth = pathArr[pathArr.length - 2]
        const merchant = pathArr[pathArr.length - 1]
        let date = new Date(parseInt(mouth))
        const M = (date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1);
        exception = (<div><span style={{ color: "#333" }} className={styles.hoverClick} onClick={() => browserHistory.goBack()}>{M}月返点详情 </span> / <span style={{color: "#999"}}>{decodeURI(merchant)}</span></div>)
    } else if (location.pathname === "/unitCabinOrderLog") {
        const search = location.search
        if (search) {
            const params = getUrlkey(location.search)
            exception = (<div><span style={{ color: "#333" }} className={styles.hoverClick} onClick={() => browserHistory.goBack()}>换电柜详情 </span> / <span style={{color: "#999"}}>{`${params.cabinetName + " - #" + params.door + "舱日志"}`}</span></div>)
        }
    } else if (location.pathname === "/stationAmountDetails") {
        const search = location.search
        if (search) {
            const params = getUrlkey(location.search)
            exception = (<div><span style={{ color: "#333" }} className={styles.hoverClick} onClick={() => browserHistory.goBack()}>{params.title} </span> / <span style={{color: "#999"}}>金额明细</span></div>)
        }
    } else if (location.pathname === "/refundApplication") {
        const params = getUrlkey(location.search)
        if (params) {
            const {status} = params
            exception = (<span>{
                status === "1" ? "待审核" : status === "2" ? "已通过" : status === "3" ? "未通过" : status === "4" ? "已退款" : ""
            }</span>);
        }
    }

    if (!menu || !menu.length) return null;
    // 匹配当前路由
    const pathArray = [];
    const current = exec(location.pathname, menu);

    const getPathArray = (item) => {
        pathArray.unshift(item);
        if (item.bpid) {
            getPathArray(queryArray(menu, item.bpid, 'id'));
        }
    };
    if (!current) {
        if (pathToRegexp('/recordDay/day/:id/:mac').exec(location.pathname)) {
            let recordDay = exec('/batteryStation', menu)
            pathArray.push(recordDay)
            pathArray.push({
                id: recordDay.id,
                name: '日记录',
            })
        }
        else if (pathToRegexp('/batteryLoseApplayList').exec(location.pathname)) {
            let recordDay = exec('/batteryLose', menu)
            pathArray.push(recordDay)
            pathArray.push({
                id: recordDay.id,
                name: '申请恢复账号',
            })
        }
        else {
            pathArray.push(menu[0]);
            pathArray.push({
                id: 404,
                name: 'Not Found',
            });
        }

    } else {
        getPathArray(current);
    }

    // 递归查找父级
    const breads = pathArray.map((item, key) => {
        const content = (
            <span>{item.icon
                ? <Icon type={item.icon} style={{ marginRight: 4 }} />
                : ''}{item.name}</span>
        );
        const canClickFirstBread = ((pathArray.length - 1) !== key) || (((pathArray.length - 1) == key) && secondBread)
        return (
            [<Breadcrumb.Item key={key}>
                {canClickFirstBread
                    ? <Link to={item.router}>
                        {content}
                    </Link>
                    : content}
            </Breadcrumb.Item>,
            <Breadcrumb.Item>
                {secondBread}
            </Breadcrumb.Item>]
        );
    });

    return (
        <div className={styles.bread}>
            <Breadcrumb>
                {exception || breads}
                {/* {breads} */}
            </Breadcrumb>
        </div>
    );
};

Bread.propTypes = {
    menu: PropTypes.array,
};

export default Bread;
