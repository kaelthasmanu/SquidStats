SQUIDSTATS_SOURCE?=	${.CURDIR}/../../../../
APP_DEST=		${DESTDIR}${LOCALBASE}/share/squidstats
APP_FILES=		app.py config.py manage_db.py alembic.ini babel.cfg \
			requirements.txt alembic database parsers routes \
			services static templates tools translations utils

install:
	@test -f ${SQUIDSTATS_SOURCE}/app.py || \
	    (echo "SQUIDSTATS_SOURCE must point to a SquidStats checkout" >&2; exit 1)
	@mkdir -p ${APP_DEST}
	@cd ${SQUIDSTATS_SOURCE} && \
	    tar -cf - ${APP_FILES} | tar -C ${APP_DEST} -xf -

plist:
	@find ${APP_DEST} -type f -print | \
	    sed 's|^${DESTDIR}||'
