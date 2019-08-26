/**
 * 消息列表
 */
import React from 'react';
import { connect } from 'dva';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import Table from './table';
import Filter from './filter';
import { defaultData } from '../../services/feedback';

@shouldComponentUpdate
class Feedback extends React.Component {
    constructor(props, context) {
        super(props, context);
        this.state = {
            queryData: {
                origin: 1
            }
        };
    }

    queryChange = (queryData) => {
        this.setState({ queryData });
    }

    render() {
        const { queryData } = this.state;

        return (
            <div className="content-inner">
                <Filter
                    query={this.queryChange}
                />
                <Table queryData={queryData} />
            </div>
        );
    }
}

export default connect(
    ({ feedback }) => ({ feedback })
)(Feedback);
