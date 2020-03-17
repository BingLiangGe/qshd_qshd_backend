import React, { Component } from 'react'
import { Table, Filter, AddModal } from './components'
import CustomUpload from "./components/customUpload"
import { connect } from "dva"

@connect(
    ({ appVersion, loading }) => ({ appVersion, loading })
)
export default class AppVersion extends Component {
    render() {
        const { appVersion, loading, dispatch } = this.props
        return (
            <div className="content-inner">
                {
                    appVersion.addVisible ?
                        <AddModal
                            appVersion={appVersion}
                            dispatch={dispatch}
                            loading={loading}
                        />
                        : null
                }
                <Filter/>
                <Table/>
                <CustomUpload/>
            </div>
        )
    }
}
