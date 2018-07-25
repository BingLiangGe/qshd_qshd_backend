import React, { Component } from 'react';
import { Card, Table } from 'antd';
import { query } from '../../../services/shareBenefitInfo';
import { isSuccess } from '../../../configs/error';
// import { columns } from '../../deviceLaunchArea/table';

const sty = {
  cardContent: {
    display: 'flex',
    alignItems: 'center',
  },
  cTime: {
    flex: '0 0 300px',
    lineHeight: '30px',
    fontSize: '14px',
  },
  cHz: {
    flex: '1',
    lineHeight: '30px',
    fontSize: '14px',
  },
};

const columns = [
  { title: '设备mac', dataIndex: 'mac' },
  { title: '设备序列号', dataIndex: 'sno' },
  { title: '设备名称', dataIndex: 'deviceName' },
  { title: '所在投放点', dataIndex: 'launchArea' },
];

class Rules extends Component {

  state = {
    info: {
      ruleDetailDtoList: [],
    },
  }

  async componentDidMount() {
    const res = await query();
    if (isSuccess(res)) {
      this.setState({
        info: res.data,
      });
    }
  }

  setTitle = (title) => (
    <p>
      {title}
      <span style={{ marginLeft: '20px', color: '#bbb', fontSize: '12px' }}>分润规则均由上级设定。若有疑问，请及时联系相关人员</span>
    </p>
  )

  render() {
    const title = (
      <p>
        规则信息
        <span style={{ marginLeft: '20px', color: '#bbb', fontSize: '12px' }}>分润规则均由上级设定。若有疑问，请及时联系相关人员</span>
      </p>
    );
    const { info } = this.state;
    return (
      <div>
        <Card noHovering title={title}>
          <div style={sty.cardContent}>
            <div style={sty.cTime}>
              <p>对账单首次生成时间:</p>
              <p>{info.startTime}</p>
            </div>
            <div style={sty.cHz}>
              <p>对账单生成频率:</p>
              <p>{info.frequencyDescription}</p>
            </div>
          </div>
        </Card>
        {info.ruleDetailDtoList.map(i => (
          <Card style={{ marginTop: '20px' }} noHovering title={this.setTitle(i.ruleDetailName)}>
            <div style={sty.cardContent}>
              <div style={sty.cTime}>
                <p>比例名称:</p>
                <p>{i.ruleDetailName}</p>
              </div>
              <div style={sty.cHz}>
                <p>分润比例:</p>
                <p>{i.sharePercentage}</p>
              </div>
              <div style={sty.cHz}>
                <p>适用设备:</p>
                <p>{i.shareTypeDescription}</p>
              </div>
            </div>
            <p style={{ margin: '10px 0', fontSize: '16px' }}>已选设备列表</p>
            <Table
              columns={columns}
              dataSource={i.ruleDetailDeviceDtoList}
            />
          </Card>
        ))}
      </div>
    );
  }
}

export default Rules;
