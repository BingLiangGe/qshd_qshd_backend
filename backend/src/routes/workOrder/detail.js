import React from 'react';
import { connect } from 'dva';
import { Spin } from 'antd';
import DetailInfo from './components/detailInfo';

class Detail extends React.Component {

  render() {
    const { params: { id }, loading } = this.props;
    return (
      <div className="content-inner">
        <Spin spinning={loading.effects['workOrder/wDetail']}>
          <DetailInfo id={id} />
        </Spin>
      </div>
    );
  }
}

// export default Detail;
export default connect(({ loading }) => ({ loading }))(Detail);
