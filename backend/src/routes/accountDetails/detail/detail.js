/**
 * 微信用户详情页
 */
import React from 'react';
import PropTypes from 'prop-types';
import { connect } from 'dva';
import { Tabs } from 'antd';
import OederTable from '../../employeeList/index';
import BaseForm from './baseForm';
import Pc, { isReleaseVersion } from '../../../components/permissionControl';
import BindDeviceTable from './bindDeviceTable';
import { api as apiPaths } from '../../../services/accountDetails';
import { api } from '../../../services/dashboard';

const TabPane = Tabs.TabPane;


@connect(({ app }) => ({ user: app.user }))
class Detail extends React.Component {

  componentDidMount() {
    const { dispatch } = this.props;
    dispatch({
      type: 'accountDetails/detail'
    });
  }
  getQueryString () {
    let regUrl = location.href.substr(location.href.indexOf('/accountDetails/')+16);
    return regUrl || 0;
  }

  render() {
    const detailData = this.props.data;
    const { user: { permissions = [] }, dispatch, loading, agentId } = this.props;

    return (
      <div className="content-inner">
        <BaseForm detailData={detailData} agentId={agentId} loading={loading} dispatch={dispatch}/>
        <Tabs defaultActiveKey='order'>
          <TabPane tab="企业员工" key="order">
            <OederTable companyId={this.getQueryString()}  />
          </TabPane>
        </Tabs>
        {/*{*/}
          {/*<Tabs defaultActiveKey='order'>*/}
            {/*/!*{!isRelease && <TabPane tab="已绑定设备列表" key="order123">*!/*/}
              {/*/!*<BindDeviceTable query={{ query: { userId: this.getQueryString() } }} />*!/*/}
            {/*/!*</TabPane>}*!/*/}
            {/*[*/}
              {/*<TabPane tab="订单管理" key="order">*/}
                {/*<OederTable importKeyWord={{ userId: 22 }} />*/}
              {/*</TabPane>,*/}
              {/*<TabPane tab="" key="recharge">*/}
                {/*/!*<RechargeTable importKeyWord={{ userId: detailData.id }} />*!/*/}
              {/*</TabPane>*/}
            {/*]*/}
          {/*</Tabs>*/}
        {/*}*/}
      </div>
    );
  }
}

Detail.propTypes = {

};

export default connect(
  ({ accountDetails, loading }) => ({ accountDetails, loading })
)(Detail);
