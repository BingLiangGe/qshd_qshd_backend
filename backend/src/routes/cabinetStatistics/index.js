/**
 * 充电柜看板
 */

import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import {api, getDeviceBoard} from "../../services/analysis";
import {isSuccess} from "../../configs";
import boardTypes from "../../components/digitalBoard/types";
import {Col, Row} from "antd";
import DigitalBoard from "../../components/digitalBoard";
import Pc from "../../components/permissionControl";
import MyMapChart from "../deviceAnalysis/charts/mapChart";

function show(pro, name) {
  const is = pro === '博力威电池';
  if (is) return name !== '租赁设备台数';
  else return true;
}

const styles = {
  selectView: {
    marginBottom: '20px'
  },
  view: {
    marginTop: '20px'
  },
  select: {
    width: '200px'
  },
  row: {
    padding: '1em'
  }
};

const types = boardTypes.filter(d => d.cabinet === 'cabinet');

@shouldComponentUpdate
class CabinetStatistics extends React.Component {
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
    const { productId, productName } = this.props;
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
        <Row gutter={16} style={styles.row} >
          <Pc url={api.getDeviceDitribution}>
            <Col className="gutter-row" xs={24} sm={12}>
              <MyMapChart productId={productId} />
            </Col>
          </Pc>
        </Row>
			</div>
		);
	}
}

export default connect(
	({ cabinetStatistics, app, loading }) => ({ cabinetStatistics, productId: app.productId, loading })
)(CabinetStatistics);
