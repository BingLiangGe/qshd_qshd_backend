/**
 * 设备管理列表
 */
import React from 'react';
import Table from '../../../components/table';
import { query, defaultData,queryAgent } from '../../../services/device';

class UserList extends Table {
  // componentWillReceiveProps(nextProps) {
  // 	if (nextProps.creatorId !== this.props.creatorId) {
  // 		this.setState(this.defaultState);
  // 	}
  // }
  getQueryString () {
    let regUrl = location.href.substr(location.href.indexOf('/agentList/')+11);
    return  parseInt(regUrl) || 0;
  }
  queryData(data) {
    // 调用请求
    console.dir(data)
    let queryDatas = {
      appKey:data.appKey,
      version: data.version,
      agent_id:this.getQueryString(),
      currentPage:data.current,
      pagesize:data.size,
    }
    return queryAgent(queryDatas);
  }

  merge() {
    const { current, size } = this.state;
    const { queryData } = this.props;
    const data = {};
    for (const k in queryData) {
      queryData[k] || queryData[k] === 0 ? data[k] = queryData[k] : null;
    }
    return { ...defaultData.query, query: { ...data }, current, size };
  }
}

export default UserList;
