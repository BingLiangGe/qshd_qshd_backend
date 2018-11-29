/**
 * 电池看板
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import {Col, Row} from "antd";
import DigitalBoard from "../../components/digitalBoard";
import boardTypes from "../../components/digitalBoard/types";
import {getDeviceBoard} from "../../services/analysis";
import {isSuccess} from "../../configs";

function show(pro, name) {
  const is = pro === '博力威电池';
  if (is) return name !== '租赁设备台数';
  else return true;
}

const types = boardTypes.filter(d => d.battery === 'battery');

@shouldComponentUpdate
class BatteryStatistics extends React.Component {
  constructor(props, context) {
    super(props, context);
    this.state = {
      queryData: {
        productId: props.productId
      },
      display: [],
    };
  }

  componentDidMount() {
    this.getDisplay();
  }

  getDisplay = async () => {
    const res = await getDeviceBoard();
    if (isSuccess(res)) {
      this.setState({
        display: res.display || [],
      });
    }
  }

	render() {
		// const { queryData } = this.state;
    // const { display = [] } = this.state;
    // const showTypes = types.filter(t =>display.includes(typeof t.dataKey === 'function' ? t.datakey : t.dataKey));
    const { productId, productName } = this.props;
		// const { batteryStatistics, loading, dispatch } = this.props;
		// const { selectedRowKeys } = batteryStatistics;

		return (
			<div className="content-inner">
        <Row gutter={16} >
          {
            types.map(t => {
              if (show(productName, t.name)) {
                return (
                  <Col className="gutter-row" xs={24} sm={12} md={12} lg={6}>
                    <DigitalBoard {...t} queryData={{ productId }} />
                  </Col>
                );
              }
            })
          }
        </Row>
			</div>
		);
	}
}

export default connect(
	({ batteryStatistics, app, loading }) => ({ batteryStatistics, productId: app.productId, loading })
)(BatteryStatistics);
