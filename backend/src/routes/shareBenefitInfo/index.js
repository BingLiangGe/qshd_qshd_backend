import React, { Component } from 'react';
import { Tabs } from 'antd';
import Information from './components/information';
import Rules from './components/rules';

const TabPane = Tabs.TabPane;
class ShareBenefitInfo extends Component {
  render() {
    return (
      <Tabs>
        <TabPane tab="分润规则" key="1">
          <Rules />
        </TabPane>
        <TabPane tab="账单信息" key="2">
          <Information />
        </TabPane>
      </Tabs>
    );
  }
}

export default ShareBenefitInfo;
