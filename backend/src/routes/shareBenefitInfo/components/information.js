import React, { Component } from 'react';
import { Card } from 'antd';
import InfoTable from './infoTable';

class Information extends Component {
  render() {
    const title = (
      <p>
        账单列表
        <span style={{ marginLeft: '20px', color: '#bbb', fontSize: '12px' }}>分润账单由上级审核并支付。若有问题，请及时联系相关人员</span>
      </p>
    );
    return (
      <div>
        <Card title={title}>
          <InfoTable />
        </Card>
      </div>
    );
  }
}

export default Information;
